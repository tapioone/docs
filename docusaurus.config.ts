import type { Config } from '@docusaurus/types';
import type { Options as DocsOptions } from '@docusaurus/plugin-content-docs';
import type { Options as ThemeOptions } from '@docusaurus/theme-classic';
import type { UserThemeConfig } from '@docusaurus/theme-common';
import { themes } from 'prism-react-renderer';

const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;
darkCodeTheme.plain.backgroundColor = "#333333";

const config: Config = {
  title: 'tapio Developer Documentation',
  tagline: 'digital. wood. works.',
  url: 'https://developer.tapio.one',
  baseUrl: '/',
  future: {
    faster: {
      rspackBundler: true,
      rspackPersistentCache: true,
      swcJsLoader: true,
      swcJsMinimizer: true,
    },
  },
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  favicon: 'img/favicon.ico',
  organizationName: 'tapioone',
  projectName: 'docs',
  themeConfig: {
    colorMode: {
      defaultMode: 'dark'
    },
    navbar: {
      title: 'DevPortal',
      logo: {
        alt: 'tapio Logo',
        src: 'img/logo_light.svg',
        srcDark: 'img/logo_dark.svg'
      },
      items: [
        {
          type: 'doc',
          docId: 'index',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://www.tapio.one/en/blog',
          label: 'Blog',
          position: 'right'
        },
        {
          href: 'https://www.tapio.one',
          label: 'Homepage',
          position: 'right'
        },
        {
          href: 'https://github.com/tapioone',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },
    footer: {
      links: [
        {
          title: 'Links',
          items: [
            {
              label: 'Docs',
              to: '/',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Facebook',
              href: 'https://www.facebook.com/tapio.Deutschland',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/channel/UCuWvcOhs358LxhUSeRipZtg',
            },
            {
              label: 'Instagram',
              href: 'https://www.instagram.com/woodisdigital/',
            },
            {
              label: 'LinkedIn',
              href: 'https://de.linkedin.com/company/tapio-gmbh',
            },
          ],
        },
        {
          title: 'Legal',
          items: [
            {
              label: 'Terms of Use',
              href: 'https://www.tapio.one/en/tapio-terms-of-use'
            },
            {
              label: 'Data Privacy Agreement',
              href: 'https://www.tapio.one/en/tapio-data-privacy-agreement'
            },
            {
              label: 'Privacy Policy',
              href: 'https://www.tapio.one/en/policy'
            },
            {
              label: 'Legal Notice',
              href: 'https://www.tapio.one/en/imprint'
            }
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} tapio GmbH.`,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
      additionalLanguages: ['csharp', 'xml-doc']
    },
  } satisfies UserThemeConfig,
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/tapioone/docs/edit/master/',
          showLastUpdateTime: true,
          routeBasePath: '/',
          docItemComponent: "@theme/ApiItem"
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies { docs: DocsOptions; theme: ThemeOptions },
    ],
  ],
  plugins: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ["en"],
        indexBlog: false,
        docsRouteBasePath: '/',
      },
    ],
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: "apiDocs",
        docsPluginId: "classic",
        config: {
          gds: {
            specPath: "https://globaldisco.tapio.one/swagger/v1/swagger.json",
            outputDir: "docs/api/gds",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          applicationApi: {
            specPath: "src/api/ApplicationApi.json",
            outputDir: "docs/api/application-api",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
        },
      }
    ],
  ],
  themes: ["docusaurus-theme-openapi-docs"]
};

export default config;
