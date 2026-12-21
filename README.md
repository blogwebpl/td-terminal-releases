# TD Terminal downloads

[Website and FAQ](https://tdterminal.eu/?lang=en) · [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K) · [GitHub releases](https://github.com/blogwebpl/td-terminal-releases/releases)

[TD Terminal 0.2.33 for Windows](https://apps.microsoft.com/detail/9N3DJZMN7X0K) is available from Microsoft Store. The current macOS and Linux downloads are version 0.2.32, which still limits saved servers, sessions, SFTP and tunnels. The full macOS beta and the unlimited Linux edition are in preparation. See the [platform comparison](https://tdterminal.eu/?lang=en#download).

| Platform | Download | What is included |
| --- | --- | --- |
| Windows 0.2.33 | [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K) | Free download. FREE allows one saved SSH profile and one active session. Buy PRO once in the app through Microsoft Store to remove both limits permanently. No subscription. |
| macOS | [DMG for Apple Silicon or Intel](https://github.com/blogwebpl/td-terminal-releases/releases/latest) | The upcoming free BETA will include all features and unlimited sessions. FREE and PRO are planned for a later Mac App Store release. |
| Linux x86_64 | [DEB or AppImage](https://github.com/blogwebpl/td-terminal-releases/releases/latest) | The upcoming edition will include all features and unlimited sessions, free forever. |

If you already have multiple profiles, Windows FREE shows only the first profile in the list. The others stay in your local vault and reappear when you buy or restore PRO. Adding another profile requires PRO. The upcoming macOS BETA and Linux builds will not limit the number of profiles.

In Windows 0.2.33, SFTP channels and tunnels within a session do not use additional slots. The stores have separate entitlements. Distribution of installers does not grant a licence to the application source.

## Pobieranie po polsku

[Strona, porównanie i FAQ](https://tdterminal.eu/pl/#download) · [Regulamin](https://tdterminal.eu/pl/terms/) · [Prywatność](https://tdterminal.eu/pl/privacy-policy/)

TD Terminal 0.2.33 dla Windows jest dostępna w Microsoft Store. Instalatory macOS i Linuksa nadal zawierają wersję 0.2.32 z ograniczeniami zapisu serwerów, sesji, SFTP i tuneli. Pełna beta dla macOS oraz Linux bez ograniczeń są w przygotowaniu.

- TD Terminal dla Windows pobierzesz bezpłatnie z [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K). W wersji FREE możesz zapisać jeden profil SSH i mieć jedną aktywną sesję. Jednorazowy zakup PRO w aplikacji przez Microsoft Store znosi oba limity na stałe, bez abonamentu.
- Przygotowywana wersja macOS BETA będzie bezpłatna i pozwoli na dowolną liczbę sesji. W [wydaniach](https://github.com/blogwebpl/td-terminal-releases/releases/latest) dostępne są pliki DMG dla Apple Silicon (`arm64`) i Intel (`x64`). Przyszłe zakupy w Mac App Store będą odrębne.
- Przygotowywana wersja dla Linuksa będzie bezpłatna na zawsze, ze wszystkimi funkcjami i bez limitu sesji. Dostępne są DEB i AppImage dla x86_64.

Jeśli masz już więcej zapisanych profili, Windows FREE pokazuje tylko pierwszy profil na liście. Pozostałe profile są przechowywane w lokalnym sejfie i znów będą widoczne po zakupie lub przywróceniu PRO. Dodanie kolejnego profilu wymaga PRO. Przygotowywane wydania na macOS i Linuksa pozwolą zapisać dowolną liczbę profili.

W systemie Windows kanały SFTP i tunele w tej samej sesji nie zajmują kolejnych miejsc. Bezpłatna dystrybucja nie oznacza udostępnienia kodu źródłowego aplikacji.

## Verify the downloads

Compare the SHA-256 digest of the downloaded file with the matching row in `SHA256SUMS-macOS.txt` or `SHA256SUMS-Linux.txt`. GitHub replaces spaces with dots in asset names. On macOS use `shasum -a 256 <file>`, on Linux use `sha256sum <file>`. A digest checks integrity. Obtain the manifest from a trusted source and retain platform signature checks.

## Release review

Use Node.js 22+ and an isolated directory containing exactly the four installers and two manifests from the same build. Windows packages stay in the private build and go only to Microsoft Store. Source archives automatically added by GitHub are outside the installer set.

```sh
node --test scripts/verify-release.test.mjs
node scripts/verify-release.mjs ./review 0.2.33
```

The check reads files locally, rejects extra or missing entries and prints expected download URLs. It creates no tag, uploads nothing and cannot publish a release. Verify signature and notarisation on macOS and smoke-test the Linux packages separately. Update the distribution notice and the website only when the corresponding build is public.
