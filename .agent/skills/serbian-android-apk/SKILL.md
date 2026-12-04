---
name: serbian-android-apk
description: Собрать Android-приложение (APK) из сайта Srpski trener для установки на телефон, выпустить новую версию APK или поправить обёртку android/. Use when asked for an APK, Android app, «собери приложение», or to update the app after site changes.
---

# Android-приложение (APK)

Приложение — минимальная обёртка WebView: весь сайт (все `*.html` и `*.js` из корня) лежит внутри APK
в `assets/www` и работает **без интернета**. Интернет нужен только «Спросить ИИ» и облаку (`sync.html`).
Проверено владельцем на его телефоне 2026-12-04 (версия 0.1). В Google Play пока не публикуем, раздаём файлом (sideload).

## Из чего состоит

| Файл | Что это |
|---|---|
| `android/AndroidManifest.xml` | Пакет `io.github.srpskitrener.app`, `versionName` / `versionCode`, minSdk 24 (Android 7), target 34. |
| `android/src/.../MainActivity.java` | WebView. Страницы отдаются из assets по адресу `https://appassets.androidplatform.net/<страница>` (`shouldInterceptRequest`). У всех страниц один постоянный https-origin, поэтому `localStorage` (прогресс, словарь, тема, настройки ИИ) общий и сохраняется между запусками, а запросы к ИИ уходят как с сайта. Чужие ссылки открываются во внешнем браузере. Кнопка «Назад» телефона = назад по страницам. |
| `android/res/` | Название «Srpski trener», синяя тема (`#1f4e8c`, как сайт), адаптивная иконка. |
| `android/make_icons.py` | Рисует иконку «Sr» с красной точкой (как в «Ударениях») во всех плотностях. |
| `android/prepare_www.py` | Копирует сайт в `assets/www`, скачивает шрифты Alegreya / Alegreya Sans / JetBrains Mono и подменяет ссылку на Google Fonts на локальный `fonts/fonts.css`. Кэш шрифтов — `android/.cache/fonts`. |
| `android/smoke_test.js` | Проверка страниц из APK в Chromium (Playwright) по тому же адресу, что в приложении, с отключённым интернетом. |
| `tools/build_apk.py` | Вся сборка одной командой. Gradle и Android Studio не нужны. |

## Сборка

```bash
python3 tools/build.py              # сначала сайт должен быть собран и проверен
python3 tools/check.py
python3 tools/build_apk.py --test   # -> dist/srpski-trener-<версия>.apk + проверка страниц
```

Нужно: Python 3 + Pillow, JDK 17+ и одно из двух:
- **Android SDK** (Android Studio или command-line tools): `build-tools` (aapt2, d8, zipalign, apksigner) и `platforms/android-34`. Скрипт ищет SDK в `ANDROID_HOME` / `ANDROID_SDK_ROOT` / стандартных папках.
- **Без SDK (Ubuntu/Debian, облачные сессии)**: `sudo apt install aapt dalvik-exchange zipalign apksigner` (пакет `aapt` даёт и `aapt2`). `android.jar` скрипт сам скачает копию из SDK (GitHub `Sable/android-platforms`), если SDK нет. В облачных сессиях Claude Code `dl.google.com` закрыт, поэтому sdkmanager и эмулятор там недоступны, а этот путь работает.

`--test` нужен Node и предустановленный Playwright (в облачных сессиях он есть). Без него собирай без `--test`.

## Новая версия

1. В `android/AndroidManifest.xml` увеличить `versionCode` (целое, +1) и `versionName` (`0.2`, `0.3`…).
2. Ключ подписи — **тот же, что у прошлых версий**: файл `android/.cache/srpski-trener.keystore` или путь в `SRPSKI_KEYSTORE` (пароль и alias — в `tools/build_apk.py`). Ключ хранит владелец, в git он не коммитится (`*.keystore` в `.gitignore`). Если ключа нет — **спросить владельца**, а не создавать новый: APK с другим ключом телефон не поставит поверх старого, придётся удалять приложение, и весь прогресс и словарь в нём пропадут (если не включена синхронизация в облако).
3. `python3 tools/build_apk.py --test`, затем отдать владельцу файл из `dist/` (в git APK не коммитится).

Собирать APK **только по просьбе владельца**, как и бандл `--bundle`. Правки сайта в APK сами не попадают: нужна новая версия.

## Проверка

- `apksigner verify` проходит (скрипт делает сам); `aapt dump badging dist/*.apk` показывает пакет, версию, `sdkVersion:'24'`.
- `--test`: главная, тест biti (ответ, «Дальше»), «← Все тесты» и карточка «Продолжить», шпаргалка в оверлее, словарь, тёмная тема, все страницы открываются без ошибок JS; из внешних адресов допустимы только сервисы ИИ и Firebase. Скриншоты — `android/.cache/shots`.
- На телефоне (делает владелец): установка поверх старой версии без удаления, прогресс сохраняется после закрытия, «Назад», «Спросить ИИ».
- Известно: вход в облако **через Google** внутри WebView не работает (Google запрещает вход во встроенных браузерах), вход по email и паролю — работает так же, как на сайте.

## Чего не делать

- Не добавлять Gradle, npm-зависимости, AndroidX, фреймворки, аналитику, рекламу; не включать озвучку.
- Не менять `package` (`io.github.srpskitrener.app`) и хост `appassets.androidplatform.net`: сменится origin, и у людей пропадут прогресс и словарь в приложении.
- Не коммитить `*.apk`, ключ подписи, `android/.cache/`.
- Не писать ник владельца в манифест, иконку, подпись ключа (`CN=Srpski trener`).
