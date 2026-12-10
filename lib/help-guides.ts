export type HelpSection = {
  title?: string
  steps: string[]
}

export type HelpGuide = {
  id: string
  title: string
  heading: string
  description: string
  group: "builder" | "other"
  sections: HelpSection[]
}

export const helpGuides: HelpGuide[] = [
  {
    id: "canva",
    title: "Canva",
    heading: "How to add a countdown widget to Canva",
    description: "Paste a countdown embed URL into a Canva website with the Embed app.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer, then open Share and embed and choose iframe. Copy the address in the iframe src. It looks like https://countdownwidget.org/embed/kmnqw. That address is the embed URL.",
          "Open the Canva website editor. In Apps, open Embed.",
          "Paste the embed URL and add it to the page. Resize the frame so the numbers are not cut off.",
          "Publish the website and open the live page. A Canva design file does not keep a live timer, so use a Canva website.",
        ],
      },
    ],
  },
  {
    id: "wordpress",
    title: "WordPress",
    heading: "How to add a countdown widget to WordPress",
    description: "Paste a countdown iframe into a WordPress Custom HTML block or widget.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed. Use the script only when this site is allowed to keep a script tag.",
          "Edit the page or post where the timer should appear.",
          "Add a Custom HTML block.",
          "Paste the iframe into the block and update the page.",
          "To put the timer in a sidebar, open Appearance, then Widgets, add a Custom HTML widget, and paste the same iframe.",
        ],
      },
    ],
  },
  {
    id: "shopify",
    title: "Shopify",
    heading: "How to add a countdown widget to Shopify",
    description: "Add a countdown iframe to a Shopify product, page, blog post, or theme section.",
    group: "builder",
    sections: [
      {
        title: "Product, page, or blog post",
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "In Shopify admin, open the product, page, or blog post.",
          "In the description editor, switch to HTML and paste the iframe. Save.",
          "Open the live product, page, or post and confirm the timer is visible.",
        ],
      },
      {
        title: "Theme",
        steps: [
          "Copy the same iframe.",
          "Go to Online Store, then Themes. Open Customize.",
          "Add a Custom Liquid block in the section where the timer should sit, and paste the iframe. Save.",
          "Edit theme code, such as theme.liquid, only when the timer must appear on every page and you are comfortable changing the theme.",
        ],
      },
    ],
  },
  {
    id: "squarespace",
    title: "Squarespace",
    heading: "How to add a countdown widget to Squarespace",
    description: "Paste a countdown iframe into a Squarespace Code block.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe. Squarespace Code blocks usually drop script tags, so do not paste the script here.",
          "Edit the page and add a block in the section where the timer should sit.",
          "Choose Code.",
          "Paste the iframe, apply the block, and save the page.",
          "Refresh the published page. If the timer vanishes when you move between pages, and the site still has Enable Ajax Loading under Design, turn that off.",
        ],
      },
    ],
  },
  {
    id: "wix",
    title: "Wix",
    heading: "How to add a countdown widget to Wix",
    description: "Paste a countdown iframe into a Wix HTML embed and publish the site.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Open the Wix editor and choose Edit Site.",
          "Click Add, then Embed Code, and choose HTML iframe.",
          "Paste the iframe into the code field and apply it.",
          "Drag the element to the right height, then publish the site.",
        ],
      },
    ],
  },
  {
    id: "weebly",
    title: "Weebly",
    heading: "How to add a countdown widget to Weebly",
    description: "Paste a countdown iframe into a Weebly Embed Code element.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Open the site and choose Edit Site.",
          "Drag an Embed Code element into the section where the timer should sit.",
          "Edit the custom HTML, paste the iframe, and click outside the element.",
          "Reload the editor to check the timer, then publish the site.",
        ],
      },
    ],
  },
  {
    id: "drupal",
    title: "Drupal",
    heading: "How to add a countdown widget to Drupal",
    description: "Paste a countdown iframe into Drupal with the Full HTML text format.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Click Add content and choose Article or Basic page.",
          "Set the text format to Full HTML and switch the editor to Source.",
          "Paste the iframe and save.",
          "If the timer disappears after save, the text format is stripping frames. Allow iframes from countdownwidget.org, or place the snippet in a custom block that uses Full HTML.",
        ],
      },
    ],
  },
  {
    id: "webflow",
    title: "Webflow",
    heading: "How to add a countdown widget to Webflow",
    description: "Paste a countdown embed into a Webflow Embed element and publish.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe or the script from Share and embed.",
          "In the Webflow dashboard, open the site in the Designer.",
          "Click Add, choose Embed, and drop it on the page.",
          "Paste the code into the custom code field and choose Save & Close.",
          "Publish the site. The timer runs on the published page, not inside the Designer canvas.",
        ],
      },
    ],
  },
  {
    id: "jimdo",
    title: "Jimdo",
    heading: "How to add a countdown widget to Jimdo",
    description: "Paste a countdown iframe into a Jimdo Widget/HTML element.",
    group: "builder",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Open the Jimdo dashboard and choose Edit website.",
          "Click Add element and choose Widget/HTML.",
          "Paste the iframe and save.",
          "Open the published page and confirm the timer is visible.",
        ],
      },
    ],
  },
  {
    id: "blogger",
    title: "Blogger",
    heading: "How to add a countdown widget to Blogger",
    description: "Paste a countdown iframe into a Blogger post or an HTML/JavaScript gadget.",
    group: "builder",
    sections: [
      {
        title: "One post",
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Edit the post and switch to HTML view.",
          "Paste the iframe, switch back to Compose to confirm it is there, and update the post.",
        ],
      },
      {
        title: "Every page",
        steps: [
          "Copy the same iframe.",
          "Open Layout and choose Add a Gadget in the section where the timer should sit.",
          "Choose HTML/JavaScript, paste the iframe, add a title if you want one, and save.",
        ],
      },
    ],
  },
  {
    id: "tumblr",
    title: "Tumblr",
    heading: "How to add a countdown widget to Tumblr",
    description: "Paste a countdown iframe into a Tumblr post, or into the theme HTML.",
    group: "builder",
    sections: [
      {
        title: "One post",
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Start a text post and switch the editor to HTML.",
          "Paste the iframe, preview the post, then publish it.",
        ],
      },
      {
        title: "The theme",
        steps: [
          "Copy the same iframe.",
          "Open the account menu, choose Edit appearance, then Edit theme, then Edit HTML.",
          "Paste the iframe after a tag you recognize, such as a block in the lower half of the theme. Search with Ctrl+F if the file is long.",
          "Update the preview until the timer sits where you want it, then save. Theme HTML is easy to break, so the post editor is the safer place for a single timer.",
        ],
      },
    ],
  },
  {
    id: "html",
    title: "HTML",
    heading: "How to add a countdown widget to an HTML page",
    description: "Paste the countdown script or iframe into the HTML where the timer should appear.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the script from Share and embed.",
          "Paste the script where the timer should appear. The script finds each countdownwidget element and fills it.",
          "If the host strips script tags, copy the iframe instead and paste that in the same place. Both show the same timer.",
        ],
      },
    ],
  },
  {
    id: "elementor",
    title: "Elementor",
    heading: "How to add a countdown widget to Elementor",
    description: "Paste a countdown iframe into an Elementor HTML widget.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Edit the page with Elementor and drag an HTML widget into the section.",
          "Paste the iframe. Use the script only when the widget keeps a script tag after you update.",
          "Update the page and view it on the front end.",
        ],
      },
    ],
  },
  {
    id: "divi",
    title: "Divi",
    heading: "How to add a countdown widget to Divi",
    description: "Paste a countdown iframe into a Divi Code module.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Edit the page with the Divi builder and add a Code module in the row where the timer should sit.",
          "Paste the iframe into the module. Use the script only when the module keeps a script tag after you save.",
          "Save the page and view it on the front end.",
        ],
      },
    ],
  },
  {
    id: "notion",
    title: "Notion",
    heading: "How to add a countdown widget to Notion",
    description: "Embed a countdown URL in Notion with the /embed command.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe. Use the address inside the iframe src, such as https://countdownwidget.org/embed/kmnqw.",
          "On the Notion page, type /embed.",
          "Paste the embed URL. Notion shows the frame on the page.",
        ],
      },
    ],
  },
  {
    id: "framer",
    title: "Framer",
    heading: "How to add a countdown widget to Framer",
    description: "Paste a countdown iframe into a Framer Embed component.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "On the canvas, add an Embed component where the timer should sit.",
          "Paste the iframe and set the component height so the numbers are not cut off.",
          "Publish the site.",
        ],
      },
    ],
  },
  {
    id: "carrd",
    title: "Carrd",
    heading: "How to add a countdown widget to Carrd",
    description: "Paste a countdown iframe into a Carrd Embed element.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Add an Embed element and choose code.",
          "Paste the iframe. Carrd keeps the frame on the published page.",
          "Publish the site.",
        ],
      },
    ],
  },
  {
    id: "google-sites",
    title: "Google Sites",
    heading: "How to add a countdown widget to Google Sites",
    description: "Paste a countdown iframe into a Google Sites embed.",
    group: "other",
    sections: [
      {
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "On the page, choose Insert, then Embed.",
          "Choose Embed code, paste the iframe, and insert it.",
          "Publish the site.",
        ],
      },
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
