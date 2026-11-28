NARAYANA AGRO & FOODS WEBSITE
=============================
Files
  index.html      Home page
  about.html      About Us
  products.html   Our Products (with filter tabs)
  contact.html    Contact
  css/style.css   All styling
  js/main.js      WhatsApp, email, forms, product filter

1) SET YOUR REAL DETAILS  (js/main.js, top of file)
   WA   = WhatsApp number, country code + digits, no + or spaces  e.g. "919812345678"
   EM   = the email that should receive enquiries
   PH1 / PH2 = phone numbers shown on the pages
   Changing these updates every page, button and form automatically.

2) EMAIL BUTTONS AND FORMS
   - Floating email button / Download Catalogue / forms:
     on a computer they open Gmail ready to send in a new tab,
     on a phone they open the email app.
   - After a form is submitted, links are shown: Open in Gmail,
     Open in email app, Copy details.

3) AUTOMATIC DELIVERY TO YOUR INBOX (recommended for the live site)
   a) Create a free form at https://formspree.io using your email.
   b) Copy its URL (looks like https://formspree.io/f/abcdwxyz).
   c) Paste it into FORM_ENDPOINT in js/main.js.
   Enquiries are then emailed to you the moment they are submitted.

4) PUBLISH
   Upload the whole folder (keep the css and js folders) to your web host.
   Keep all four .html files in the same folder as css/ and js/.

Note: images are gold/green placeholder panels. Replace the
<div class="ph"> blocks with <img> tags to add your photos.

PRODUCT PHOTOS
  Put photos in the images/ folder using the file names listed in
  images/README.txt (for example images/shell-grit.jpg).
  Missing photos automatically show a placeholder.

ADDING A NEW PRODUCT
  Copy one product card in products.html (the block that starts with
  <div class="card" data-c="...">), change the name, category (data-c and
  the label), description and image file name, and add the name to the
  product dropdown in each form (on all four pages).
