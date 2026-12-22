# GitLab Workspace for DeepSeek Harness

[简体中文](README.md) · English · [Windows downloads](https://github.com/iueleven/dsh-gitlab-workspace/releases/latest) · [MIT](LICENSE)

Plan work, start a development session from a GitLab issue, review merge requests and track delivery inside DSH Desktop. This independent community plugin connects directly to your GitLab instance. It does not require a separate server. The plugin interface is primarily in Chinese.

When no project is selected, opening the issue board, merge requests or a new issue brings up the project picker. Search by name or path across visible, joined or starred projects. Check the full path before choosing a row. Escape clears a query first, then goes back.

On the issue board, cards may sit side by side within a single group. Empty groups remain available for valid moves. A count of `…` is pending, `30+` is a lower bound, and `0` is a confirmed empty result. Clearing filters resets the risk view but retains fixed board constraints. Workflow mapping is under board settings.

## Install on Windows

1. Use a DSH Desktop build that supports local plugins (`^0.3.0-rc.2`). The target platforms are Windows 10 and 11; Windows 10 has not been tested on hardware.
2. Download the **Windows ZIP** from Releases, not the source archive. Compare its SHA-256 with the accompanying checksum using `Get-FileHash`. Extract the entire archive to a permanent directory.
3. In Plugins → Add plugin, select the extracted `GitLab-Workspace` directory containing `package.json`. Enable the plugin and keep this directory in place. After upgrading, fully quit DSH (including its tray process) and restart it.
4. Open GitLab from the sidebar or conversation toolbar. Replace `http://127.0.0.1:80` with your own GitLab URL. Prefer HTTPS; HTTP sends credentials and project data in clear text. An internal CA certificate in PEM format is supported.

## Sign in

Register a non-confidential OAuth application with the exact redirect URI `http://127.0.0.1:49527/oauth/callback`. Enter the public application ID and authorize in your browser using PKCE. Choose `read_api` for read-only access or `api` for writes. Teams can preconfigure a public ID in `oauth.json`. Never put a secret or token there.

Alternatively, create a personal access token in GitLab and paste it into the plugin's password field, never into chat. Remembered credentials use Windows DPAPI and DSH credential storage. Revoke access in GitLab when necessary.

## Daily workflows

In 1.2, use the GitLab menu for projects, work, to-dos and activity. Resume an existing session before creating a branch. If assignment fails, verify and retry only that step. An MR references an issue by default; closing it is a separate intent. Review the latest commit, checks and expected closures before merging. In project management, use **查看项目统计** for project statistics and drill-downs. Current blockers are grouped by MR, separately from past pipeline failures. Reports distinguish changes during the period from outstanding blockers.

- **Personal planning:** Search by keyword, `#156` or `!328`. Add an issue, MR or local task to today's agenda. Assign a time and priority, defer it or mark it complete. Local completion does not close an issue. Times control sorting, not alarms.
- **Development:** Start from an issue. Select a branch and a trusted repository root with a matching `origin`, or clone into an empty folder. Git for Windows is needed for local operations. For WSL paths such as `\\wsl.localhost\Ubuntu\home\me\repo`, configure Git and authentication inside the distribution. Resolve outstanding changes before switching branches. Completed steps are not rolled back if a later step fails.
- **Review:** Inspect diffs, reply in discussions, check approvals and CI, then confirm any write. GitLab permissions and project policies still apply.
- **Project management:** Follow projects to aggregate risks and workload. Group boards by workflow, assignee, milestone or due date. Multiple label filters require all selected labels. A shared issue can count toward multiple people.
- **AI reports:** Preview a personal daily report or a project's morning or weekly report. Check source coverage before sending it to DSH. Only use a model approved to receive your project data.

## Build and test

Use Node.js 24 and Python 3.12 on Windows. No npm install is needed.

```powershell
node build.mjs
$env:GLW_TEST_DPAPI = '1'
node --test --test-isolation=none
python package.py
```

The archive is written to `dist`. Automated checks initialize the Windows picker without showing a window. Interactive folder selection, sign-in and live writes require separate acceptance testing.
