# TD Terminal downloads

[Website and FAQ](https://tdterminal.eu/?lang=en) · [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K) · [GitHub releases](https://github.com/blogwebpl/td-terminal-releases/releases)

This repository distributes official installers. The model below describes the next release. Older downloads through 0.2.32 may use earlier terms. For current availability see the [platform comparison](https://tdterminal.eu/?lang=en#download).

| Platform | Download | What is included |
| --- | --- | --- |
| Windows | [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K) | Free download. FREE allows one saved SSH profile and one active session. A one-time in-app purchase of PRO is planned to remove both limits permanently. No subscription. |
| macOS | [DMG for Apple Silicon or Intel](https://github.com/blogwebpl/td-terminal-releases/releases/latest) | Full free BETA with unlimited sessions. Separate FREE and PRO editions are planned for the Mac App Store. |
| Linux x86_64 | [DEB or AppImage](https://github.com/blogwebpl/td-terminal-releases/releases/latest) | All features and unlimited sessions, free forever. |

If you already have multiple profiles, Windows FREE shows only the first profile in the list. The others stay in your local vault and reappear when you buy or restore PRO. Adding another profile requires PRO. macOS BETA and Linux have no profile limit.

SFTP channels and tunnels within a session do not use additional slots. The stores have separate entitlements. Distribution of installers does not grant a licence to the application source.

## Pobieranie po polsku

[Strona, porównanie i FAQ](https://tdterminal.eu/pl/#download) · [Regulamin](https://tdterminal.eu/pl/terms/) · [Prywatność](https://tdterminal.eu/pl/privacy-policy/)

Nowy model dotyczy przygotowywanego wydania. Instalatory do 0.2.32 włącznie mogą działać na wcześniejszych zasadach.

- Windows jest dostępny w [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K). W bezpłatnej wersji FREE możesz zapisać jeden profil SSH i mieć jedną aktywną sesję. Planowany zakup PRO w aplikacji zniesie oba limity na stałe za jednorazową opłatą, bez abonamentu.
- macOS BETA jest bezpłatna i nie ogranicza sesji. W [wydaniach](https://github.com/blogwebpl/td-terminal-releases/releases/latest) dostępne są pliki DMG dla Apple Silicon (`arm64`) i Intel (`x64`). Przyszłe zakupy w Mac App Store będą odrębne.
- Linux pozostaje bezpłatny na zawsze, ze wszystkimi funkcjami i bez limitu sesji. Dostępne są DEB i AppImage dla x86_64.

Jeśli masz już więcej zapisanych profili, Windows FREE pokazuje tylko pierwszy profil na liście. Pozostałe profile są przechowywane w lokalnym sejfie i znów będą widoczne po zakupie lub przywróceniu PRO. Dodanie kolejnego profilu wymaga PRO. W macOS BETA i Linuksie liczba profili jest dowolna.

Kanały SFTP i tunele w tej samej sesji nie zajmują kolejnych miejsc. Bezpłatna dystrybucja nie oznacza udostępnienia kodu źródłowego aplikacji.

## Verify the downloads

Compare the SHA-256 digest of the downloaded file with the matching row in `SHA256SUMS-macOS.txt` or `SHA256SUMS-Linux.txt`. GitHub replaces spaces with dots in asset names. On macOS use `shasum -a 256 <file>`, on Linux use `sha256sum <file>`. A digest checks integrity. Obtain the manifest from a trusted source and retain platform signature checks.

## Release review

Use Node.js 22+ and an isolated directory containing exactly the four installers and two manifests from the same build. Windows packages stay in the private build and go only to Microsoft Store. Source archives automatically added by GitHub are outside the installer set.

```sh
node --test scripts/verify-release.test.mjs
node scripts/verify-release.mjs ./review 0.2.33
```

The check reads files locally, rejects extra or missing entries and prints expected download URLs. It creates no tag, uploads nothing and cannot publish a release. Verify signature and notarisation on macOS and smoke-test the Linux packages separately. Update the distribution notice and the website only when the corresponding build is public.
