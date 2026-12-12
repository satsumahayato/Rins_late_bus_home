RIN'S LATE BUS HOME: A PAPER JOURNEY MAP
How to open and run it on your own computer

WHAT THIS IS
An interactive pop-up paper town for a human-centered design class. It walks
through one rider's evening bus trip home in five stages. For each stage it
shows what Rin does, thinks and feels, a bright spot in the experience, and an
idea to make it even better, plus a line showing how Rin feels across the trip.

WHAT YOU NEED
- A computer (Mac or Windows) with a recent Chrome, Edge, Firefox or Safari.
- An internet connection. The page loads its 3D library from the web.
- Python 3, which is used only to start a small local web server (step 3).
  Most Macs already have it. On Windows, you can get it free from python.org
  or the Microsoft Store.

WHY NOT JUST DOUBLE-CLICK index.html?
The page is made of several JavaScript files that load each other. Browsers
block that when a page is opened straight from a file, so the scene stays
blank. Running a small local web server (step 3) fixes this. Nothing is
installed, and nothing leaves your computer.

STEP 1. Unzip
Double-click rins-late-bus-home.zip. You get a folder called
rins-late-bus-home that holds index.html, scene.js, harness.js, a lib folder
and this README.

STEP 2. Open a terminal in that folder
- Mac: open the Terminal app, type   cd   followed by a space, drag the
  rins-late-bus-home folder into the Terminal window, then press Return.
- Windows: open the rins-late-bus-home folder in File Explorer, click the
  address bar, type   cmd   and press Enter.

STEP 3. Start the local server
- Mac:      python3 -m http.server 8000
- Windows:  py -m http.server 8000
  (if that doesn't work, try:  python -m http.server 8000)

You should see a line like "Serving HTTP on ... port 8000".
Leave this window open while you use the page.

The first time on a Mac, you may be asked to install "command line developer
tools". Click Install, wait for it to finish, then run the command again.

STEP 4. Open the page
In your browser, go to:   http://localhost:8000
You'll see "Folding the paper town..." for a few seconds, then the scene.

HOW TO USE IT
- Next stage / Back buttons, or the Right and Left arrow keys (Space also
  moves forward).
- The numbered buttons jump straight to a stage.
- Overview (or the O key) shows the whole map with every stage folded up.
- Drag on the scene to look around a little.
- Paper sounds play only after your first click or key press.

WHEN YOU'RE DONE
Close the browser tab, then go back to the terminal window and press
Control + C to stop the server. You can then close the terminal.

IF SOMETHING GOES WRONG
- Blank page or an error message: check that you went to
  http://localhost:8000 (not the index.html file) and that you're online.
- "Address already in use": another program is using port 8000. Use 8080
  instead in both step 3 and step 4.
- "python3" or "py" not found: Python isn't installed. Install it from
  python.org, then try step 3 again.
- The scene is very slow: the page needs a computer with 3D graphics turned on
  in the browser (WebGL). Try another browser, such as Chrome.

ANOTHER WAY, IF YOU USE VISUAL STUDIO CODE
Open the rins-late-bus-home folder in VS Code, install the free "Live Server"
extension, right-click index.html and choose "Open with Live Server".

CREDITS
Built with Papercraft by Shikhar (@xikhar), an open-source kit under the MIT
license (see LICENSE-papercraft.txt and github.com/xikhar/papercraft), and
the three.js 3D library.
