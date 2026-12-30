export type HelpFigure = {
  src: string
  alt: string
  caption: string
}

export type HelpStep = {
  text: string
  figure?: HelpFigure
}

export type HelpSection = {
  title?: string
  steps: HelpStep[]
}

export type HelpExample = "iframe" | "script" | "both" | "url"

export type HelpGuide = {
  id: string
  title: string
  heading: string
  description: string
  group: "builder" | "other"
  example: HelpExample
  intro: string[]
  sections: HelpSection[]
  checks: string[]
}

const share: HelpFigure = {
  src: "/help/share.png",
  alt: "Share and embed with the iframe selected and a sample countdown iframe",
  caption: "Copy iframe from Share and embed. The sample code kmnqw stands in for the code on your saved timer.",
}

const result: HelpFigure = {
  src: "/help/result.png",
  alt: "A published page with a countdown of days, hours, minutes, and seconds",
  caption: "Open the public page after you publish. The iframe is 180 pixels tall and fills the column.",
}

function shot(src: string, alt: string, caption: string): HelpFigure {
  return { src, alt, caption }
}

export const helpGuides: HelpGuide[] = [
  {
    id: "canva",
    title: "Canva",
    heading: "Countdown Timer for Canva",
    description: "Countdown timer for Canva. Paste a countdown embed URL into a Canva website with the Embed app.",
    group: "builder",
    example: "url",
    intro: [
      "Canva shows a live countdown on a Canva website, not inside a design file. A poster or a presentation does not keep running the seconds after you download it. Open the website editor, then the Embed app, and paste the timer address.",
      "The address is the URL inside the iframe, such as https://countdownwidget.org/embed/kmnqw. Copy it from Share and embed. Resize the frame on the canvas so the day, hour, minute, and second labels are not cut off.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer on the countdown page. Set the date, time, and time zone, then open Share and embed. Copy the address in the iframe src. That address is what Canva asks for. A saved edit on this site updates the frame later. You do not paste a new address for a color or a date change.",
            figure: share,
          },
          {
            text: "Open the Canva website editor. In Apps, open Embed. If Embed is not in the list, search the apps panel for it. Paste the embed URL and add it to the page. Drag the frame until the numbers have room, then publish the website and open the live page.",
            figure: shot(
              "/help/canva/embed.png",
              "Canva website editor with the Embed app and the timer URL highlighted",
              "Apps, then Embed. Paste the timer address, not the whole iframe tag.",
            ),
          },
          {
            text: "A Canva design download is a picture. It will not count down on its own. Use the published website when the visitor should see the numbers move. Count-up, clock, and ticker use this same address style.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The frame is blank: the pasted value is the whole iframe tag, or a page URL from the browser bar. Paste only the embed address, the one that starts with https://countdownwidget.org/embed/.",
      "The numbers are clipped: the Embed frame is shorter than the timer. Make the frame taller on the canvas. The usual iframe height is 180 pixels.",
      "The design file looks frozen: that is expected. Publish a Canva website and open that public page.",
    ],
  },
  {
    id: "wordpress",
    title: "WordPress",
    heading: "Countdown Timer for WordPress",
    description: "Countdown timer for WordPress. Add a countdown widget to WordPress with a Custom HTML block or widget. Paste the iframe, then publish.",
    group: "builder",
    example: "both",
    intro: [
      "A WordPress page or post shows the timer when the iframe sits in a Custom HTML block. A paragraph block does not keep the frame. The script tag works only when this site is allowed to keep script tags. A security plugin or the theme can remove them, so the iframe is the paste to try first.",
      "The same iframe can sit in a sidebar or a footer. Open Appearance, then Widgets, add Custom HTML, and paste it there. Classic Widgets uses that same widget name.",
    ],
    sections: [
      {
        title: "A page or a post",
        steps: [
          {
            text: "Make the timer on the countdown page. Set the date, time, and time zone, then open Share and embed and copy iframe. The example on this page uses the public code kmnqw. Your saved timer has its own code. A later edit to the saved timer updates every page that already has this snippet. You do not paste a new snippet for a date or a color change.",
            figure: share,
          },
          {
            text: "Open Pages or Posts and edit the page where the timer should appear. Click the block inserter and search for Custom HTML. On an empty line you can also type /html and press Enter. Do not paste the iframe into a paragraph. The editor will strip the tag.",
            figure: shot(
              "/help/wordpress/block.png",
              "WordPress editor with Custom HTML selected from the block inserter",
              "Add a block, then Custom HTML. The paragraph block is the wrong place.",
            ),
          },
          {
            text: "Paste the iframe into the Custom HTML block. Preview on the block toolbar shows the numbers inside the editor. The iframe is 180 pixels tall and fills the width of the column. If the numbers are cut off, raise the height attribute or the block height before you leave the editor.",
            figure: shot(
              "/help/wordpress/paste.png",
              "WordPress Custom HTML block with a countdown iframe and the Update button",
              "Paste the iframe, then Update. Preview on the block is optional.",
            ),
          },
          {
            text: "Click Update or Publish, then open the public URL in a new tab. The editor is not the page visitors get. Check a phone width as well. The timer stays inside the column. Hide a unit in More settings on the countdown page if the numbers feel tight.",
            figure: result,
          },
        ],
      },
      {
        title: "A sidebar or a footer",
        steps: [
          {
            text: "Open Appearance, then Widgets. Pick the widget area, such as the sidebar or the footer, and add Custom HTML. Paste the same iframe you used on the page. Give the widget a title only if you want a heading above the timer, then update. The block widgets screen and the older widgets screen both have Custom HTML.",
            figure: shot(
              "/help/wordpress/widgets.png",
              "WordPress widgets screen with a Custom HTML widget and a countdown iframe",
              "Appearance, then Widgets, then Custom HTML. Paste the same iframe.",
            ),
          },
        ],
      },
    ],
    checks: [
      "The public page has no timer: the theme or a security plugin removed the code. Confirm the block is Custom HTML and that you pasted the iframe, not the script.",
      "You only see it in the editor: the page is still a draft, or a cache is serving the old HTML. Publish, then reload the public URL.",
      "The numbers are clipped: the iframe is 180 pixels tall. Raise that height or the block height.",
      "The zero moment looks wrong for a visitor in another country: the timer uses the time zone saved on the countdown, not the visitor's clock.",
    ],
  },
  {
    id: "shopify",
    title: "Shopify",
    heading: "Countdown Timer for Shopify",
    description: "Countdown timer for Shopify. Add a countdown iframe to a Shopify product, page, blog post, or theme section.",
    group: "builder",
    example: "iframe",
    intro: [
      "Shopify can show the timer in a product description, a page, a blog post, or a theme section. The description editor has to be in HTML before you paste. The visual description will not keep an iframe.",
      "A Custom Liquid block in the theme editor is the place for a timer that should sit outside the description, such as under the product title. Edit theme code, such as theme.liquid, only when the timer must appear on every page and you are comfortable changing the theme.",
    ],
    sections: [
      {
        title: "Product, page, or blog post",
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. The sample below uses kmnqw. Replace that with the code from your saved timer. One snippet can be pasted on several products. They all show the same saved timer.",
            figure: share,
          },
          {
            text: "In Shopify admin, open the product, page, or blog post. In the description, switch to HTML. The control is often Show HTML in the corner of the editor. Paste the iframe, save, and open the live product, page, or post. The theme preview inside admin can hide a frame that the public page shows.",
            figure: shot(
              "/help/shopify/product.png",
              "Shopify product editor in HTML view with a countdown iframe and Save",
              "Open the product, page, or post, switch the description to HTML, and paste the iframe.",
            ),
          },
          {
            text: "On the live page the timer fills the description column. The iframe is 180 pixels tall. If the product description cuts the numbers off, raise the height attribute and save again.",
            figure: result,
          },
        ],
      },
      {
        title: "Theme section",
        steps: [
          {
            text: "Copy the same iframe. Go to Online Store, then Themes, and open Customize. Add a Custom Liquid block in the section where the timer should sit, paste the iframe, and save. Use Edit code for a header or a footer only when you want the timer on every page and you can restore the theme if the file breaks.",
            figure: shot(
              "/help/shopify/theme.png",
              "Shopify theme customizer with a Custom Liquid block and a countdown iframe",
              "Online Store, Themes, Customize, then a Custom Liquid block.",
            ),
          },
        ],
      },
    ],
    checks: [
      "The description shows the raw iframe text: the editor was still in visual mode. Switch to HTML, paste again, and save.",
      "The timer is on the product in admin and missing in the shop: the theme or an app filters iframes in descriptions. Try the Custom Liquid block in Customize instead.",
      "A theme file edit removed the header: restore the theme file from the copy you made before the edit. The description paste does not require a theme file.",
    ],
  },
  {
    id: "squarespace",
    title: "Squarespace",
    heading: "Countdown Timer for Squarespace",
    description: "Add a countdown timer for Squarespace with a Code block. Paste the countdown widget iframe, apply the block, and publish the page.",
    group: "builder",
    example: "iframe",
    intro: [
      "A countdown timer for Squarespace runs from a Code block. Code blocks usually drop script tags, so paste the countdown widget iframe and do not rely on the script. The block belongs in the section where the timer should sit, then you apply it and save the page. This is the embed steps for a sale, launch, or event on a Squarespace site.",
      "If the timer appears and then vanishes when you move between pages, the site may still have Enable Ajax Loading under Design. Turn that off and check the public page again. The iframe is 180 pixels tall. Raise the block height if the numbers are cut off.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the countdown timer for Squarespace on the countdown page and copy the iframe from Share and embed. Keep the iframe, not the script. The sample code on this page is the shape Squarespace should store.",
            figure: share,
          },
          {
            text: "Edit the page and add a block in the section where the timer should sit. Choose Code. Paste the iframe into the code field, apply the block, and save the page. Refresh the published page rather than judging the timer only from the editor.",
            figure: shot(
              "/help/squarespace/code.png",
              "Squarespace editor with a Code block and a countdown iframe",
              "Add a block, choose Code, and paste the iframe. Code blocks usually drop a script tag.",
            ),
          },
          {
            text: "Open the public page and click through to another page and back. If the timer disappears on the second view, and Design still has Enable Ajax Loading, turn that off. Then reload the public page.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The Code block is empty after you apply it: a script tag was pasted. Replace it with the iframe.",
      "The timer shows once and disappears while you browse the site: turn off Enable Ajax Loading under Design, then reload.",
      "The numbers are cut off: raise the Code block height. The iframe itself is 180 pixels tall.",
    ],
  },
  {
    id: "wix",
    title: "Wix",
    heading: "Countdown Timer for Wix",
    description: "Countdown timer for Wix. Paste a countdown iframe into a Wix HTML embed and publish the site.",
    group: "builder",
    example: "iframe",
    intro: [
      "Wix shows the timer from an HTML iframe element. Open the editor, add Embed Code, choose HTML iframe, and paste the iframe. The element has its own height. If that height is shorter than the timer, the numbers are cut off even when the code is correct.",
      "Publish after you set the height. The editor canvas is not the live site. Count-up, clock, and ticker use this same iframe.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. The sample below is the code the HTML iframe element should contain.",
            figure: share,
          },
          {
            text: "Open the Wix editor and choose Edit Site. Click Add, then Embed Code, and choose HTML iframe. Paste the iframe into the code field and apply it. Drag the element until the day, hour, minute, and second rows are fully visible, then publish the site and open the live URL.",
            figure: shot(
              "/help/wix/iframe.png",
              "Wix editor with Embed Code, an HTML iframe, and Publish",
              "Add, Embed Code, HTML iframe. Set the element height before you publish.",
            ),
          },
          {
            text: "On the published page the timer stays inside the element you placed. A later change to the saved timer on this site updates that frame. You do not add a second element for a date change.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The element is on the canvas and the live site is blank: the site was not published after the paste, or the code field has the page URL instead of the iframe.",
      "Only the top of the numbers shows: the HTML iframe element is too short. Drag it taller than 180 pixels and publish again.",
      "A script tag was pasted into a field that asked for a website address: use the HTML iframe element and paste the iframe tag.",
    ],
  },
  {
    id: "weebly",
    title: "Weebly",
    heading: "Countdown Timer for Weebly",
    description: "Countdown timer for Weebly. Paste a countdown iframe into a Weebly Embed Code element.",
    group: "builder",
    example: "iframe",
    intro: [
      "Weebly shows the timer from an Embed Code element. Drag that element into the section, edit the custom HTML, and paste the iframe. Click outside the element so Weebly stores the HTML, then publish.",
      "Reload the editor if the frame stays blank after the paste. The published site is the page to judge. The iframe is 180 pixels tall.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. Use the iframe when you are not sure the editor will keep a script tag.",
            figure: share,
          },
          {
            text: "Open the site and choose Edit Site. Drag an Embed Code element into the section where the timer should sit. Edit the custom HTML, paste the iframe, and click outside the element. Reload the editor to confirm the numbers, then publish.",
            figure: shot(
              "/help/weebly/embed.png",
              "Weebly editor with an Embed Code element and a countdown iframe",
              "Edit Site, drag Embed Code, paste the iframe, then click outside the element.",
            ),
          },
          {
            text: "Open the published page. The timer fills the element. If the section is narrow, the numbers stay inside it. Hide a unit on the countdown page if a phone width feels tight.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The element shows the code as text: the paste went into a text element. Use Embed Code and edit its custom HTML.",
      "The editor is blank after a correct paste: reload the editor, then check the published page. Some builders do not run the frame until the page is public.",
      "The numbers are cut off: make the Embed Code element at least 180 pixels tall and publish again.",
    ],
  },
  {
    id: "drupal",
    title: "Drupal",
    heading: "Countdown Timer for Drupal",
    description: "Countdown timer for Drupal. Paste a countdown iframe into Drupal with the Full HTML text format.",
    group: "builder",
    example: "iframe",
    intro: [
      "Drupal shows the timer when the text format allows an iframe. Full HTML is the format to select before you switch the editor to Source and paste. A filtered format can delete the frame on save even though you saw it in the editor.",
      "If the timer disappears after save, allow iframes from countdownwidget.org in that text format, or place the snippet in a custom block that uses Full HTML. Do not loosen a format for the whole site if a single block is enough.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. The iframe is the tag the text format has to allow.",
            figure: share,
          },
          {
            text: "Click Add content and choose Article or Basic page. Set the text format to Full HTML and switch the editor to Source. Paste the iframe in the source view, not in the visual view, and save. Open the saved page as a visitor would.",
            figure: shot(
              "/help/drupal/source.png",
              "Drupal editor in Source view with Full HTML and a countdown iframe",
              "Text format Full HTML, then Source, then the iframe.",
            ),
          },
          {
            text: "The saved page should show the timer in the body. The frame is 180 pixels tall and uses the width of the content region.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "Save removes the timer: the text format is stripping frames. Switch that content item to Full HTML, or allow iframes from countdownwidget.org.",
      "The source view shows the iframe and the page shows nothing: a filter still runs on output. Check the text format filters for an iframe restriction.",
      "You do not want Full HTML on articles: put the iframe in a custom block that uses Full HTML and place that block in the region.",
    ],
  },
  {
    id: "webflow",
    title: "Webflow",
    heading: "Countdown Timer for Webflow",
    description: "Countdown timer for Webflow. Paste a countdown embed into a Webflow Embed element and publish.",
    group: "builder",
    example: "both",
    intro: [
      "Webflow shows the timer from an Embed element on the published site. The Designer canvas does not run the countdown. Paste the iframe or the script into the custom code field, save, and publish.",
      "Use the iframe if you want a fixed 180 pixel frame. The script follows the timer height and fills the element. Both show the same saved timer.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe or the script from Share and embed. Either one can go in the Embed element. The sample on this page shows both shapes.",
            figure: share,
          },
          {
            text: "In the Webflow dashboard, open the site in the Designer. Click Add, choose Embed, and drop it on the page. Paste the code into the custom code field and choose Save & Close. Publish the site, then open the published URL. The canvas can stay empty or show a placeholder. That is not a failed paste.",
            figure: shot(
              "/help/webflow/embed.png",
              "Webflow Designer with an Embed element, countdown code, and Publish",
              "Add, Embed, paste, Save and Close, then publish. The canvas does not run the timer.",
            ),
          },
          {
            text: "On the published page the timer sits where you dropped the element. Change the date or the colors on the saved timer. The published element picks that up without a new paste.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The Designer shows a placeholder: publish and open the live site before you treat the embed as broken.",
      "The published page is blank: the custom code field was closed without Save & Close, or the site was not published after the save.",
      "The script was removed and the iframe remains: use the iframe. It does not need a script tag.",
    ],
  },
  {
    id: "jimdo",
    title: "Jimdo",
    heading: "Countdown Timer for Jimdo",
    description: "Countdown timer for Jimdo. Paste a countdown iframe into a Jimdo Widget/HTML element.",
    group: "builder",
    example: "iframe",
    intro: [
      "Jimdo shows the timer from a Widget/HTML element. Open the dashboard, edit the website, add that element, and paste the iframe. The visual text element will not keep the frame. Put the element under the heading it belongs to. A text block above it is only the heading.",
      "Save, then open the published page. The iframe is 180 pixels tall and fills the column.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. That tag is what the Widget/HTML element should store.",
            figure: share,
          },
          {
            text: "Open the Jimdo dashboard and choose Edit website. Click Add element and choose Widget/HTML. Paste the iframe and save. Open the published page and confirm the numbers are visible.",
            figure: shot(
              "/help/jimdo/html.png",
              "Jimdo editor with a Widget/HTML element and a countdown iframe",
              "Edit website, Add element, Widget/HTML, then paste the iframe.",
            ),
          },
          {
            text: "The published column shows the same timer as the preview on this site. A later edit here updates the frame. You do not add the element again for a date change.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The page shows the iframe as readable text: the paste landed in a text element. Add Widget/HTML and paste there.",
      "The editor looks right and the public page is old: save, then open the published URL rather than the editor tab.",
      "The numbers are cut off: raise the element height above 180 pixels and save again.",
    ],
  },
  {
    id: "blogger",
    title: "Blogger",
    heading: "Countdown Timer for Blogger",
    description: "Countdown timer for Blogger. Paste a countdown iframe into a Blogger post or an HTML/JavaScript gadget.",
    group: "builder",
    example: "iframe",
    intro: [
      "A single Blogger post takes the iframe in HTML view. Compose view can rewrite the tag, so paste in HTML view and switch back to Compose only to confirm the frame is there.",
      "A timer on every page uses Layout, then an HTML/JavaScript gadget, with the same iframe. The gadget can have a title. Leave the title blank if you do not want a heading above the numbers.",
    ],
    sections: [
      {
        title: "One post",
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. You will paste that tag in HTML view.",
            figure: share,
          },
          {
            text: "Edit the post and switch to HTML view. Paste the iframe where the timer should appear in the post. Switch back to Compose to confirm the frame is present, then update the post and open the public post URL.",
            figure: shot(
              "/help/blogger/post.png",
              "Blogger post editor in HTML view with a countdown iframe",
              "Edit the post, switch to HTML view, and paste the iframe there.",
            ),
          },
        ],
      },
      {
        title: "Every page",
        steps: [
          {
            text: "Copy the same iframe. Open Layout and choose Add a Gadget in the section where the timer should sit. Choose HTML/JavaScript, paste the iframe, add a title if you want one, and save. Open the blog homepage. The gadget stays in that layout area on the pages that use it.",
            figure: shot(
              "/help/blogger/gadget.png",
              "Blogger layout screen with an HTML/JavaScript gadget and a countdown iframe",
              "Layout, Add a Gadget, HTML/JavaScript. This is the every-page paste.",
            ),
          },
          {
            text: "The public page shows the timer in the gadget or in the post, depending on which paste you used. Both can be on the same blog. They load the same saved timer when the code matches.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "Compose shows the tag as text: you pasted in Compose. Switch to HTML view and paste the iframe there.",
      "The post is updated and the homepage is missing the timer: a post paste does not fill the layout. Add the HTML/JavaScript gadget for every page.",
      "The gadget title repeats the timer name: clear the gadget title. The timer already has its own name.",
    ],
  },
  {
    id: "tumblr",
    title: "Tumblr",
    heading: "Countdown Timer for Tumblr",
    description: "Countdown timer for Tumblr. Paste a countdown iframe into a Tumblr post, or into the theme HTML.",
    group: "builder",
    example: "iframe",
    intro: [
      "A text post can hold the timer. Switch that post to HTML, paste the iframe, preview, and publish. That is the safer place for a single timer.",
      "The theme HTML can hold the same iframe so it appears with the theme. Theme HTML is easy to break. Paste after a tag you recognize, preview until the timer sits where you want it, and save a copy of the theme before you edit.",
    ],
    sections: [
      {
        title: "One post",
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. The post editor should receive the iframe, not the page link alone.",
            figure: share,
          },
          {
            text: "Start a text post and switch the editor to HTML. Paste the iframe, preview the post, then publish it. Open the published post. The frame is 180 pixels tall.",
            figure: shot(
              "/help/tumblr/post.png",
              "Tumblr text post in HTML view with a countdown iframe",
              "Text post, HTML, paste the iframe, preview, then publish.",
            ),
          },
          {
            text: "The published post shows the timer in the post body. A later edit to the saved timer updates this post. You do not edit the post again for a color change.",
            figure: result,
          },
        ],
      },
      {
        title: "The theme",
        steps: [
          {
            text: "Copy the same iframe. Open the account menu, choose Edit appearance, then Edit theme, then Edit HTML. Paste the iframe after a tag you recognize, such as a block in the lower half of the theme. Search with Ctrl+F if the file is long. Update the preview until the timer sits where you want it, then save. If the preview loses the header or the posts, restore the theme HTML you copied first. The post editor remains the safer place for one timer.",
          },
        ],
      },
    ],
    checks: [
      "The post shows a link instead of a timer: HTML view was off and Tumblr stored the address as a link. Switch to HTML and paste the iframe tag.",
      "The theme preview is broken: restore the previous theme HTML. Do not keep guessing inside the file.",
      "The numbers are cut off in the post: raise the iframe height above 180 pixels and update the post.",
    ],
  },
  {
    id: "html",
    title: "HTML",
    heading: "Countdown Timer for HTML",
    description: "Countdown timer for HTML. Paste the countdown script or iframe into the HTML where the timer should appear.",
    group: "other",
    example: "both",
    intro: [
      "An HTML page can take the script or the iframe. Paste it where the timer should appear in the body, not in the head. The script finds each countdownwidget element and fills it. The iframe is one frame, 180 pixels tall, and it fills the width of its parent.",
      "If the host strips script tags, use the iframe in the same place. Both show the same saved timer. A static file and a template use the same paste.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the script from Share and embed. The script line loads embed.js. The div with class countdownwidget is the spot that becomes the timer. Keep those two lines together.",
            figure: share,
          },
          {
            text: "Paste the script where the timer should appear. If this host removes script tags, copy the iframe instead and paste that in the same place. Save the file and open it through the site, not only as a local file, if the host is what serves the page.",
            figure: shot(
              "/help/html/page.png",
              "An HTML file with the countdown iframe pasted in the body",
              "Paste in the body where the timer should appear. Use the iframe if script tags are removed.",
            ),
          },
          {
            text: "Reload the page. The timer uses the time zone saved with the countdown. The sample page on this guide is the layout you should see: a heading, then the numbers, inside the column that contains the paste.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The page shows the div and no numbers: the script tag was removed, or embed.js did not load. Paste the iframe instead.",
      "The iframe is present and blank: the src must be the embed address, including the timer code. The sample uses kmnqw. Yours is the code from Share and embed.",
      "A local file will not load the script because the browser blocks it: open the page on the host, or use the iframe while you test locally.",
    ],
  },
  {
    id: "elementor",
    title: "Elementor",
    heading: "Countdown Timer for Elementor",
    description: "Countdown timer for Elementor. Paste a countdown iframe into an Elementor HTML widget.",
    group: "other",
    example: "iframe",
    intro: [
      "Elementor shows the timer from an HTML widget. Drag that widget into the section, paste the iframe, and update the page. Use the script only when the widget still contains the script tag after you update. A text editor widget is a different control. It will show the tag as words instead of a timer.",
      "Judge the timer on the front end. The Elementor canvas can show the code or a short frame before the page is updated.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. That is the paste for the HTML widget.",
            figure: share,
          },
          {
            text: "Edit the page with Elementor and drag an HTML widget into the section. Paste the iframe. Update the page and view it on the front end. If the numbers are cut off, set the widget or the section min-height above 180 pixels.",
            figure: shot(
              "/help/elementor/html.png",
              "Elementor HTML widget with a countdown iframe and Update",
              "Edit with Elementor, HTML widget, paste the iframe, then Update.",
            ),
          },
          {
            text: "The front end shows the timer in that section. A sidebar built with Elementor uses another HTML widget and the same iframe. WordPress widgets outside Elementor are on the WordPress guide.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The widget shows the tag as text on the front end: the paste is in a text widget. Use the HTML widget.",
      "Update removed the script: paste the iframe. It does not need a script tag.",
      "The front end is unchanged: you are looking at a cached page. Reload the public URL after Update.",
    ],
  },
  {
    id: "divi",
    title: "Divi",
    heading: "Countdown Timer for Divi",
    description: "Countdown timer for Divi. Paste a countdown iframe into a Divi Code module.",
    group: "other",
    example: "iframe",
    intro: [
      "Divi shows the timer from a Code module. Add the module in the row where the timer should sit, paste the iframe, and save. Use the script only when the module still contains the script tag after you save. A text module is a different control. It will not run the frame.",
      "View the page on the front end. The builder view is not the check. The iframe is 180 pixels tall.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. The Code module should store that tag.",
            figure: share,
          },
          {
            text: "Edit the page with the Divi builder and add a Code module in the row where the timer should sit. Paste the iframe into the module and save. Open the front end. If the row clips the numbers, give the module a height of at least 180 pixels.",
            figure: shot(
              "/help/divi/code.png",
              "Divi builder with a Code module and a countdown iframe",
              "Divi builder, add a Code module, paste the iframe, then save.",
            ),
          },
          {
            text: "The front end column shows the timer. Editing the saved timer on this site updates the module. You do not replace the code for a date change.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The module is empty after save: a script tag was removed. Paste the iframe.",
      "The builder shows the timer and the front end does not: save the page, clear the theme cache if you use one, and reload the public URL.",
      "The numbers are cut off: raise the Code module height above 180 pixels.",
    ],
  },
  {
    id: "notion",
    title: "Notion",
    heading: "Countdown Timer for Notion",
    description: "Add a countdown timer for Notion with /embed. Paste the countdown widget timer address, not the full iframe tag.",
    group: "other",
    example: "url",
    intro: [
      "A countdown timer for Notion embeds the timer address. Type /embed on the page and paste the URL from the iframe src, such as https://countdownwidget.org/embed/kmnqw. Notion shows the frame on the page.",
      "The whole iframe tag is the wrong paste. Notion wants the address. A Notion page that is not shared will not show the timer to anyone else. Share or publish the page after the embed is in place.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe. Use the address inside the iframe src. The sample on this page is that address. Your saved timer replaces kmnqw.",
            figure: share,
          },
          {
            text: "On the Notion page, type /embed and choose Embed. Paste the embed URL and confirm it. Notion loads the frame in the block. Resize the block if the numbers are cut off. The usual height is 180 pixels.",
            figure: shot(
              "/help/notion/embed.png",
              "Notion page with the embed command and the countdown URL",
              "Type /embed and paste the timer address, not the iframe tag.",
            ),
          },
          {
            text: "Open the page the way a visitor will, including a published Notion site if that is how you share it. The frame runs the saved timer. A date change on this site updates the block.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "Notion shows an error or an empty block: the paste was the iframe tag or a countdown page URL from the browser bar. Paste the embed address only.",
      "You can see it and someone else cannot: the Notion page is still private. Share or publish it.",
      "The block is a thin strip: drag the embed block taller than 180 pixels.",
    ],
  },
  {
    id: "framer",
    title: "Framer",
    heading: "Countdown Timer for Framer",
    description: "Countdown timer for Framer. Paste a countdown iframe into a Framer Embed component.",
    group: "other",
    example: "iframe",
    intro: [
      "Framer shows the timer from an Embed component. Add it on the canvas, paste the iframe, and set the component height so the numbers are not cut off. Publish the site to see the live page. The component width follows the frame you drew. A narrow frame still shows the same timer, with the units inside that width.",
      "The iframe is 180 pixels tall. A shorter component clips the labels. The canvas height and the published height should both clear that.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. That tag goes in the Embed component.",
            figure: share,
          },
          {
            text: "On the canvas, add an Embed component where the timer should sit. Paste the iframe and set the component height so the numbers are fully visible. Publish the site and open the published URL.",
            figure: shot(
              "/help/framer/embed.png",
              "Framer canvas with an Embed component and a countdown iframe",
              "Add an Embed component, paste the iframe, set the height, then publish.",
            ),
          },
          {
            text: "The published page shows the timer in that component. Editing the saved timer updates the embed. You do not publish a new snippet for a color change, though Framer still needs a publish when you change the component itself.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The canvas is empty: the Embed field has the page URL instead of the iframe tag. Paste the iframe.",
      "The published site is older than the canvas: publish after the paste.",
      "The labels are cut off: set the Embed component taller than 180 pixels and publish again.",
    ],
  },
  {
    id: "carrd",
    title: "Carrd",
    heading: "Countdown Timer for Carrd",
    description: "Countdown timer for Carrd. Paste a countdown iframe into a Carrd Embed element.",
    group: "other",
    example: "iframe",
    intro: [
      "Carrd shows the timer from an Embed element set to code. Add the element, paste the iframe, and publish. Carrd keeps the frame on the published page. Put it under the heading it belongs to. A text element above it is only the heading, and it does not hold the timer.",
      "The iframe is 180 pixels tall. If the section is shorter, the numbers clip. Set the embed height before you publish.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. Code mode is the mode that should receive this tag.",
            figure: share,
          },
          {
            text: "Add an Embed element and choose code. Paste the iframe. Publish the site and open the published page. The timer fills the embed width.",
            figure: shot(
              "/help/carrd/embed.png",
              "Carrd editor with an Embed element in code mode and a countdown iframe",
              "Add an Embed element, choose code, paste the iframe, and publish.",
            ),
          },
          {
            text: "The published Carrd page shows the timer in that element. A later edit to the saved timer updates it. Publish again only when you change the Carrd element itself.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "The element shows a link: code mode was not selected. Choose code and paste the iframe tag.",
      "The published page is blank: publish after the paste, then open the public Carrd URL.",
      "The numbers are cut off: raise the embed height above 180 pixels and publish again.",
    ],
  },
  {
    id: "google-sites",
    title: "Google Sites",
    heading: "Countdown Timer for Google Sites",
    description: "Countdown timer for Google Sites. Paste a countdown iframe into a Google Sites embed.",
    group: "other",
    example: "iframe",
    intro: [
      "Google Sites shows the timer from Insert, then Embed, then Embed code. Paste the iframe. The by-URL choice wants an address. If you use that instead, paste the embed URL, not the whole tag.",
      "Publish the site after the embed is in place. The editor can show the frame before the site is public. Visitors only see the published version.",
    ],
    sections: [
      {
        steps: [
          {
            text: "Make the timer and copy the iframe from Share and embed. Embed code is the field that takes this tag. The address inside the src is the by-URL alternative.",
            figure: share,
          },
          {
            text: "On the page, choose Insert, then Embed. Choose Embed code, paste the iframe, and insert it. Resize the embed if the numbers are cut off. The iframe is 180 pixels tall. Publish the site and open the published URL.",
            figure: shot(
              "/help/google-sites/embed.png",
              "Google Sites insert embed dialog with a countdown iframe",
              "Insert, Embed, Embed code, paste the iframe, then publish.",
            ),
          },
          {
            text: "The published page shows the timer in the embed. A date or color change on the saved timer updates the frame without a new insert.",
            figure: result,
          },
        ],
      },
    ],
    checks: [
      "Embed by URL fails: you pasted the iframe tag into the URL field. Use Embed code for the tag, or paste only the https://countdownwidget.org/embed/ address into the URL field.",
      "You see the timer and a visitor does not: the site is not published, or the visitor has an old tab. Publish and open the public Sites URL.",
      "The embed is a short strip: drag it taller than 180 pixels and publish again.",
    ],
  },
]

const platformIconFile: Record<string, string> = {
  canva: "canva.svg",
  wordpress: "wordpress.svg",
  shopify: "shopify.png",
  squarespace: "squarespace.png",
  wix: "wix.png",
  weebly: "weebly.png",
  drupal: "drupal.png",
  webflow: "webflow.svg",
  jimdo: "jimdo.png",
  blogger: "blogger.png",
  tumblr: "tumblr.png",
}

export function platformIcon(id: string) {
  const file = platformIconFile[id]
  return file ? `/integrations/${file}` : null
}

export function helpGuide(id: string): HelpGuide | undefined {
  return helpGuides.find((guide) => guide.id === id)
}

export const builderPlatforms = helpGuides.filter((guide) => guide.group === "builder").map((guide) => guide.id)
