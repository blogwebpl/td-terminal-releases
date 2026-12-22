# TD Terminal downloads

[Website and FAQ](https://tdterminal.eu/?lang=en) · [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K) · [GitHub releases](https://github.com/blogwebpl/td-terminal-releases/releases)

TD Terminal 1.2.39 is available for macOS and Linux. You can now select Dutch (Nederlands) in Settings. The Windows version is distributed through Microsoft Store. [Compare editions](https://tdterminal.eu/?lang=en#download).

| Platform | Download | What is included |
| --- | --- | --- |
| Windows | [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K) | Free download. FREE allows one saved SSH profile and one active session. Buy PRO once in the app through Microsoft Store to remove both limits permanently. No subscription. |
| macOS 12+ | [Apple Silicon](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-mac-arm64.dmg) · [Intel](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-mac-x64.dmg) | The free beta includes all features with unlimited saved servers and simultaneous connections. It has no scheduled expiry date. |
| Linux x86_64 | [DEB](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-linux-amd64.deb) · [AppImage](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-linux-x86_64.AppImage) | All features are free permanently, with unlimited saved servers and simultaneous connections. |

If you already have multiple profiles, TD Terminal FREE on Windows shows only the first profile in the list. The others stay in your local vault and reappear when you buy or restore PRO. Adding another profile requires PRO.

On Windows, SFTP channels and tunnels within a session do not use additional slots. Distribution of installers does not grant a licence to the application source.

## Pobieranie po polsku

[Strona, porównanie i FAQ](https://tdterminal.eu/pl/#download) · [Regulamin](https://tdterminal.eu/pl/terms/) · [Prywatność](https://tdterminal.eu/pl/privacy-policy/)

TD Terminal 1.2.39 jest dostępny dla systemów macOS i Linux. W ustawieniach można teraz wybrać język niderlandzki (Nederlands). Wersję dla Windows pobierzesz z Microsoft Store. [Porównaj wersje](https://tdterminal.eu/pl/#download).

- TD Terminal dla Windows pobierzesz bezpłatnie z [Microsoft Store](https://apps.microsoft.com/detail/9N3DJZMN7X0K). W wersji FREE możesz zapisać jeden profil SSH i mieć jedną aktywną sesję. Jednorazowy zakup PRO w aplikacji przez Microsoft Store znosi oba limity na stałe, bez abonamentu.
- **macOS 12 lub nowszy** · [Apple Silicon](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-mac-arm64.dmg) · [Intel](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-mac-x64.dmg). Bezpłatna beta zawiera wszystkie funkcje. Nie ma ustalonej daty zakończenia ani limitu zapisanych serwerów i jednoczesnych połączeń.
- **Linux x86_64** · [DEB](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-linux-amd64.deb) · [AppImage](https://github.com/blogwebpl/td-terminal-releases/releases/download/v1.2.39/TD.Terminal-1.2.39-linux-x86_64.AppImage). Wszystkie funkcje są darmowe na stałe, bez limitu zapisanych serwerów i jednoczesnych połączeń.

Jeśli masz już więcej zapisanych profili, TD Terminal FREE w systemie Windows pokazuje tylko pierwszy profil na liście. Pozostałe profile są przechowywane w lokalnym sejfie i znów będą widoczne po zakupie lub przywróceniu PRO. Dodanie kolejnego profilu wymaga PRO.

W systemie Windows kanały SFTP i tunele w tej samej sesji nie zajmują kolejnych miejsc. Bezpłatna dystrybucja nie oznacza udostępnienia kodu źródłowego aplikacji.

## Verify the downloads

Compare the SHA-256 digest of the downloaded file with the matching row in `SHA256SUMS-macOS.txt` or `SHA256SUMS-Linux.txt`. GitHub replaces spaces with dots in asset names. On macOS use `shasum -a 256 <file>`, on Linux use `sha256sum <file>`. A digest checks integrity. Obtain the manifest from a trusted source and retain platform signature checks.

## Release review

Use Node.js 22+ and an isolated directory containing exactly the four installers and two manifests from the same build. Windows packages stay in the private build and go only to Microsoft Store. Source archives automatically added by GitHub are outside the installer set.

```sh
node --test scripts/verify-release.test.mjs
node scripts/verify-release.mjs ./review 1.2.39
```

The check reads files locally, rejects extra or missing entries and prints expected download URLs. It creates no tag, uploads nothing and cannot publish a release. Verify signature and notarisation on macOS and smoke-test the Linux packages separately. Update the distribution notice and the website only when the corresponding build is public.
