"""Exercise failure boundaries without connecting to GitHub or the server."""
from pathlib import Path
import hashlib
import json
import os
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


class DeploymentTests(unittest.TestCase):
    def test_invalid_payload_stops_before_connecting(self):
        with tempfile.TemporaryDirectory() as directory:
            release = Path(directory)
            (release / 'public/en').mkdir(parents=True)
            for name in ['index.html', 'en/index.html']:
                (release / 'public' / name).write_text('expected')
            manifest = {'git_revision': 'a' * 40,
                        'site_config': {'base_url': 'https://omote-nashi.info/'},
                        'files': {name: hashlib.sha256(b'expected').hexdigest()
                                  for name in ['index.html', 'en/index.html']}}
            (release / 'manifest.json').write_text(json.dumps(manifest))
            (release / 'public/index.html').write_text('tampered')
            result = subprocess.run(['bash', str(ROOT / 'scripts/deploy_sakura.sh'), str(release)],
                                    env={**os.environ, 'SAKURA_OMOTENASHI_SSH_KEY': 'invalid-key',
                                         'GITHUB_SHA': 'a' * 40, 'GITHUB_RUN_ID': '1',
                                         'GITHUB_RUN_ATTEMPT': '1'}, capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('AssertionError: index.html', result.stderr)
            self.assertNotIn('Load key', result.stderr)

    def test_setup_does_not_enable_deployment_after_connection_failure(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            commands = root / 'commands'
            commands.mkdir()
            log = root / 'gh.log'
            (commands / 'gh').write_text('#!/bin/sh\nprintf "%s\\n" "$*" >> "$TEST_LOG"\n')
            (commands / 'ssh').write_text('#!/bin/sh\nexit 255\n')
            for path in commands.iterdir():
                path.chmod(0o755)
            result = subprocess.run(['bash', str(ROOT / 'scripts/setup_sakura_deploy.sh')],
                                    env={**os.environ, 'HOME': str(root), 'TEST_LOG': str(log),
                                         'PATH': str(commands) + os.pathsep + os.environ['PATH']},
                                    capture_output=True, text=True)
            self.assertEqual(result.returncode, 255)
            self.assertNotIn('secret set', log.read_text())
            self.assertNotIn('variable set', log.read_text())
            self.assertNotIn('workflow run', log.read_text())
            self.assertFalse((root / '.ssh/omotenashi_deploy_ed25519').exists())

    def test_setup_preserves_existing_keys_and_is_repeatable(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            commands, local, remote = root / 'commands', root / 'local', root / 'remote'
            commands.mkdir()
            (local / '.ssh').mkdir(parents=True)
            (remote / '.ssh').mkdir(parents=True)
            authorized = remote / '.ssh/authorized_keys'
            authorized.write_text('existing-authorized-key\n')
            # Execute the real remote append command in an isolated fake server home.
            (commands / 'ssh').write_text('''#!/usr/bin/env python3
import os, subprocess, sys
command = sys.argv[-1]
if 'authorized_keys' in command:
    result = subprocess.run(command, shell=True, env={**os.environ, 'HOME': os.environ['REMOTE_HOME']})
    sys.exit(result.returncode)
sys.stdin.read()
''')
            (commands / 'gh').write_text('''#!/usr/bin/env python3
import os, sys
with open(os.environ['TEST_LOG'], 'a') as log:
    log.write(' '.join(sys.argv[1:]) + '\\n')
if sys.argv[1:3] == ['secret', 'set']:
    assert 'BEGIN OPENSSH PRIVATE KEY' in sys.stdin.read()
''')
            for path in commands.iterdir():
                path.chmod(0o755)
            env = {**os.environ, 'HOME': str(local), 'REMOTE_HOME': str(remote),
                   'TEST_LOG': str(root / 'gh.log'),
                   'PATH': str(commands) + os.pathsep + os.environ['PATH']}
            for _ in range(2):
                result = subprocess.run(['bash', str(ROOT / 'scripts/setup_sakura_deploy.sh')],
                                        env=env, capture_output=True, text=True)
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertNotIn('PRIVATE KEY', result.stdout + result.stderr)
            text = authorized.read_text()
            self.assertTrue(text.startswith('existing-authorized-key\n'))
            self.assertEqual(text.count('no-agent-forwarding'), 1)
            self.assertEqual(text.count('ssh-ed25519'), 1)
            log = (root / 'gh.log').read_text()
            self.assertLess(log.index('secret set'), log.index('variable set'))
            self.assertLess(log.index('variable set'), log.index('workflow run'))


if __name__ == '__main__':
    unittest.main()
