# Browser data

Use only fictional records and a separate profile per demonstration. Browser identity can be edited by the device user. It grants no trusted server privileges.

| Key | Handling |
|---|---|
| mh_user | Persistent ID for Remember Me or temporary ID in sessionStorage |
| mh_redirect | Session navigation hint |
| mh_theme, theme | Shared display preferences |
| mh_users_db | Local demo accounts. A successful matching password login upgrades the legacy account with a random salt and PBKDF2 verifier. Untouched accounts can still contain plaintext. |
| Existing email-prefixed journal, mood and playlist keys | Existing key preserved for the matching identity |
| mh_stress_assessment | A legacy record is read only for a matching userEmail and numeric totalScore |
| lifeArchitectState, mh_week_plan, moments, wins and other unscoped records | New records use per-account keys. Ambiguous originals stay untouched and are not attributed automatically. |
| Guest tools | Session storage in the current tab. Close the tab between guests. |

Changing domain, scheme or port changes the storage origin. The settings export includes name, email, join date, journal and moods. It omits account secrets. Deleting a demo account does not erase every tool record. Avoid reusing the same email on a shared device. Browser quotas and denied storage may interrupt writes. There is no server backup.
