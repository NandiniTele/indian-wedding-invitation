# RSVP setup: Google Sheet + Drive (about 10 minutes)

RSVPs go into a Google Sheet you own. Aadhaar files go into a private Drive folder,
named `<ID>_1.jpg`, `<ID>_2.pdf`, … where **ID** is the number in the sheet's first column.

## 1. Create the sheet and paste the script

1. Go to [sheets.new](https://sheets.new) and name it e.g. **Wedding RSVPs**.
2. In the sheet: **Extensions → Apps Script**.
3. Delete everything in `Code.gs` and paste in the contents of `apps-script/Code.gs` from this project.
4. Click **Save** (disk icon).

## 2. Run setup once

1. In the toolbar's function dropdown pick **setup**, then click **▶ Run**.
2. Google will ask for permission. Click **Review permissions**, choose your account,
   then **Advanced → Go to (project name) (unsafe) → Allow**.
   ("Unsafe" just means Google hasn't reviewed your personal script.)
3. The log shows a link to the new folder **Wedding RSVP – Aadhaar (private)** in your Drive,
   and the sheet now has an **RSVPs** tab with headers.

## 3. Publish it as a web app

1. **Deploy → New deployment**. Click the gear next to "Select type" → **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**.
3. Click **Deploy** and copy the **Web app URL** (ends in `/exec`).

"Anyone" only lets people *send* an RSVP. Nobody can read the sheet or the folder
through this URL; they stay private to your Google account.

## 4. Connect the website

In `src/weddingConfig.js`, paste the URL:

```js
rsvp: {
  endpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
  ...
}
```

Send a test RSVP from the site and check that a row and the files appear.

## Changing the script later

After editing `Code.gs`: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
The URL stays the same.

## After the wedding

Delete the Aadhaar folder from Drive (and empty Drive's Bin) once the stay is over.
