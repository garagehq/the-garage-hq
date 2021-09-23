import Head from "next/head";

const defaults = {
  title: "The Garage | A boutique hardware & software engineering shop",
  description: "A boutique hardware & software engineering shop.",
  url: "https://thegarage.dev/",
  image: "https://thegarage.dev/social.jpg",
};

const Meta = ({ meta = {} }) => {
  const head = { ...defaults, ...meta };
  return (
    <Head>
      <title>{head.title}</title>
      <meta property="og:title" content={head.title} key="title" />
      <meta property="og:description" content={head.description} />
      <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={head.url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={head.image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={head.title} />
      <meta name="twitter:description" content={head.description} />
    </Head>
  );
};

export default Meta;
