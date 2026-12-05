# MusicBlast

MusicBlast is a static website for a fictional open-air electronic music festival in Bengaluru. It uses HTML, CSS and JavaScript without a build step.

## Run

Open `index.html` in Chrome, Edge or Firefox. For consistent browser storage and caption loading, serve the directory locally.

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Demo

1. Scroll to the trailer and press Play. The original trailer is included as a local MP4 with English captions.
2. Check the countdown for 17 April 2027 at 6:00 PM IST.
3. Submit the empty registration or use an invalid email to see the validation.
4. Enter sample details such as Alex Rao and alex@example.com, choose a pass, and submit. A separate confirmation page displays the pass and a reference code.

The registration is a front-end demo. The browser tab stores the guest name, pass and reference in session storage. The email is validated and discarded. There is no server or email delivery.

## Push to GitHub

Create an empty GitHub repository under your account. From the extracted project folder, replace the example URL with your repository URL and run:

```sh
git init -b main
git add .
git commit -m "Build MusicBlast festival website"
git remote add origin https://github.com/YOUR-USERNAME/musicblast.git
git push -u origin main
```

For GitHub Pages, select **Settings → Pages → Deploy from a branch → main → / (root)**. All asset and confirmation links use relative paths.
