import { READMESection } from "../types";

// Standard mapping of technologies to shields.io badges with official logos and colors
const TECH_BADGES: Record<string, { label: string; bg: string; logo: string; logoColor: string }> = {
  // Frontend
  React: { label: "React", bg: "20232A", logo: "react", logoColor: "61DAFB" },
  "Next.js": { label: "Next.js", bg: "000000", logo: "nextdotjs", logoColor: "white" },
  Vue: { label: "Vue.js", bg: "35495E", logo: "vuedotjs", logoColor: "4FC08D" },
  Svelte: { label: "Svelte", bg: "FF3E00", logo: "svelte", logoColor: "white" },
  Angular: { label: "Angular", bg: "DD0031", logo: "angular", logoColor: "white" },
  TypeScript: { label: "TypeScript", bg: "007ACC", logo: "typescript", logoColor: "white" },
  JavaScript: { label: "JavaScript", bg: "F7DF1E", logo: "javascript", logoColor: "black" },
  HTML5: { label: "HTML5", bg: "E34F26", logo: "html5", logoColor: "white" },
  CSS3: { label: "CSS3", bg: "1572B6", logo: "css3", logoColor: "white" },
  "Tailwind CSS": { label: "Tailwind CSS", bg: "38B2AC", logo: "tailwind-css", logoColor: "white" },
  Sass: { label: "Sass", bg: "CC6699", logo: "sass", logoColor: "white" },
  Bootstrap: { label: "Bootstrap", bg: "563D7C", logo: "bootstrap", logoColor: "white" },
  Recharts: { label: "Recharts", bg: "22c55e", logo: "chartjs", logoColor: "white" },

  // Backend
  "Node.js": { label: "Node.js", bg: "339933", logo: "nodedotjs", logoColor: "white" },
  Express: { label: "Express", bg: "000000", logo: "express", logoColor: "white" },
  Python: { label: "Python", bg: "3776AB", logo: "python", logoColor: "white" },
  Django: { label: "Django", bg: "092E20", logo: "django", logoColor: "white" },
  FastAPI: { label: "FastAPI", bg: "009688", logo: "fastapi", logoColor: "white" },
  Go: { label: "Go", bg: "00ADD8", logo: "go", logoColor: "white" },
  Rust: { label: "Rust", bg: "000000", logo: "rust", logoColor: "white" },
  Java: { label: "Java", bg: "007396", logo: "java", logoColor: "white" },
  "Spring Boot": { label: "Spring Boot", bg: "6DB33F", logo: "springboot", logoColor: "white" },
  "C#": { label: "C%23", bg: "239120", logo: "c-sharp", logoColor: "white" },
  Ruby: { label: "Ruby", bg: "CC342D", logo: "ruby", logoColor: "white" },
  "Ruby on Rails": { label: "Rails", bg: "CC0000", logo: "rubyonrails", logoColor: "white" },
  PHP: { label: "PHP", bg: "777BB4", logo: "php", logoColor: "white" },
  Laravel: { label: "Laravel", bg: "FF2D20", logo: "laravel", logoColor: "white" },

  // Database
  PostgreSQL: { label: "PostgreSQL", bg: "316192", logo: "postgresql", logoColor: "white" },
  MySQL: { label: "MySQL", bg: "4479A1", logo: "mysql", logoColor: "white" },
  MongoDB: { label: "MongoDB", bg: "4EA94B", logo: "mongodb", logoColor: "white" },
  SQLite: { label: "SQLite", bg: "003B57", logo: "sqlite", logoColor: "white" },
  Redis: { label: "Redis", bg: "DC382D", logo: "redis", logoColor: "white" },
  Prisma: { label: "Prisma", bg: "123A8F", logo: "prisma", logoColor: "white" },
  GraphQL: { label: "GraphQL", bg: "E10098", logo: "graphql", logoColor: "white" },
  Firebase: { label: "Firebase", bg: "FFCA28", logo: "firebase", logoColor: "black" },
  Supabase: { label: "Supabase", bg: "3ECF8E", logo: "supabase", logoColor: "white" },

  // DevOps & Tools
  Docker: { label: "Docker", bg: "2496ED", logo: "docker", logoColor: "white" },
  Kubernetes: { label: "Kubernetes", bg: "326CE5", logo: "kubernetes", logoColor: "white" },
  AWS: { label: "AWS", bg: "232F3E", logo: "amazon-aws", logoColor: "white" },
  "Google Cloud": { label: "GCP", bg: "4285F4", logo: "google-cloud", logoColor: "white" },
  Vercel: { label: "Vercel", bg: "000000", logo: "vercel", logoColor: "white" },
  Netlify: { label: "Netlify", bg: "00C7B7", logo: "netlify", logoColor: "white" },
  "GitHub Actions": { label: "GitHub Actions", bg: "2088FF", logo: "github-actions", logoColor: "white" },
  "GitLab CI": { label: "GitLab CI", bg: "FC6D26", logo: "gitlab", logoColor: "white" },
  Jest: { label: "Jest", bg: "C21325", logo: "jest", logoColor: "white" },
  Vitest: { label: "Vitest", bg: "6E9F18", logo: "vitest", logoColor: "white" },
  Cypress: { label: "Cypress", bg: "17202C", logo: "cypress", logoColor: "white" },
  Git: { label: "Git", bg: "F05032", logo: "git", logoColor: "white" },
  Figma: { label: "Figma", bg: "F24E1E", logo: "figma", logoColor: "white" },
  Webpack: { label: "Webpack", bg: "8DD6F9", logo: "webpack", logoColor: "black" },
  Vite: { label: "Vite", bg: "646CFF", logo: "vite", logoColor: "white" },
  "Stripe API": { label: "Stripe", bg: "008F81", logo: "stripe", logoColor: "white" },
};

function generateTechBadgeUrl(tech: string): string {
  const cleanTech = tech.trim();
  const config = TECH_BADGES[cleanTech];
  if (config) {
    return `https://img.shields.io/badge/${config.label}-${config.bg}?style=for-the-badge&logo=${config.logo}&logoColor=${config.logoColor}`;
  }
  // Fallback for custom entries
  const urlSafeTech = encodeURIComponent(cleanTech);
  return `https://img.shields.io/badge/${urlSafeTech}-555555?style=for-the-badge`;
}

export function generateMarkdown(sections: READMESection[]): string {
  let markdown = "";

  sections.forEach((section) => {
    const { type, data } = section;

    switch (type) {
      case "project-info": {
        const { title, subtitle, logoUrl, logoAlign, logoSize, bannerUrl, websiteUrl, demoUrl } = data;
        
        // Banner
        if (bannerUrl) {
          markdown += `![${title} Banner](${bannerUrl})\n\n`;
        }

        // Title and Logo alignment layout
        if (logoUrl) {
          const size = logoSize || "100";
          if (logoAlign === "center") {
            markdown += `<p align="center">\n  <img src="${logoUrl}" alt="${title} Logo" width="${size}" />\n</p>\n\n`;
            markdown += `<h1 align="center">${title}</h1>\n\n`;
            if (subtitle) {
              markdown += `<p align="center">\n  ${subtitle}\n</p>\n\n`;
            }
          } else if (logoAlign === "right") {
            markdown += `<p align="right">\n  <img src="${logoUrl}" alt="${title} Logo" width="${size}" />\n</p>\n\n`;
            markdown += `# ${title}\n\n`;
            if (subtitle) {
              markdown += `> ${subtitle}\n\n`;
            }
          } else {
            // Left (Side by side image and title)
            markdown += `<img src="${logoUrl}" align="left" width="${size}" style="margin-right: 15px;" />\n\n`;
            markdown += `# ${title}\n\n`;
            if (subtitle) {
              markdown += `${subtitle}\n\n`;
            }
            markdown += `<br clear="left"/>\n\n`;
          }
        } else {
          // No logo
          markdown += `# ${title}\n\n`;
          if (subtitle) {
            markdown += `${subtitle}\n\n`;
          }
        }

        // Demo & Website links
        if (websiteUrl || demoUrl) {
          const links: string[] = [];
          if (websiteUrl) {
            links.push(`[🌐 Live Website](${websiteUrl})`);
          }
          if (demoUrl) {
            links.push(`[✨ Live Demo](${demoUrl})`);
          }
          if (logoAlign === "center") {
            markdown += `<p align="center">\n  ${links.join(" &nbsp;•&nbsp; ")}\n</p>\n\n`;
          } else {
            markdown += `${links.join(" &nbsp;•&nbsp; ")}\n\n`;
          }
        }
        break;
      }

      case "badges": {
        const { items } = data;
        if (items && items.length > 0) {
          const badgesMarkup = items
            .map((item: any) => {
              const label = encodeURIComponent(item.label || "Badge");
              const value = encodeURIComponent(item.value || "Status");
              const color = item.color || "blue";
              const style = item.style || "flat";
              const imgUrl = `https://img.shields.io/badge/${label}-${value}-${color}?style=${style}`;
              
              if (item.link) {
                return `[![${item.label}](${imgUrl})](${item.link})`;
              }
              return `![${item.label}](${imgUrl})`;
            })
            .join(" ");
          
          markdown += `${badgesMarkup}\n\n`;
        }
        break;
      }

      case "tech-stack": {
        const { categories, displayStyle } = data;
        if (categories && categories.length > 0) {
          markdown += `## 🛠️ Tech Stack\n\n`;
          
          if (displayStyle === "badges") {
            categories.forEach((cat: any) => {
              if (cat.items && cat.items.length > 0) {
                markdown += `**${cat.name}**\n\n`;
                const badgeLine = cat.items
                  .map((tech: string) => `![${tech}](${generateTechBadgeUrl(tech)})`)
                  .join(" ");
                markdown += `${badgeLine}\n\n`;
              }
            });
          } else if (displayStyle === "grid") {
            markdown += `<table width="100%">\n`;
            categories.forEach((cat: any) => {
              if (cat.items && cat.items.length > 0) {
                markdown += `  <tr>\n`;
                markdown += `    <td width="25%"><b>${cat.name}</b></td>\n`;
                markdown += `    <td>${cat.items.join(", ")}</td>\n`;
                markdown += `  </tr>\n`;
              }
            });
            markdown += `</table>\n\n`;
          } else {
            // standard list
            categories.forEach((cat: any) => {
              if (cat.items && cat.items.length > 0) {
                markdown += `### ${cat.name}\n`;
                cat.items.forEach((item: string) => {
                  markdown += `- ${item}\n`;
                });
                markdown += `\n`;
              }
            });
          }
        }
        break;
      }

      case "features": {
        const { items, displayStyle } = data;
        if (items && items.length > 0) {
          markdown += `## ✨ Features\n\n`;

          if (displayStyle === "cards") {
            markdown += `| Feature | Description |\n`;
            markdown += `| :--- | :--- |\n`;
            items.forEach((item: any) => {
              const icon = item.icon ? `${item.icon} ` : "";
              markdown += `| **${icon}${item.title}** | ${item.desc} |\n`;
            });
            markdown += `\n`;
          } else if (displayStyle === "table") {
            markdown += `<ul>\n`;
            items.forEach((item: any) => {
              const icon = item.icon ? `${item.icon} ` : "🔹";
              markdown += `  <li><b>${icon} ${item.title}</b>: ${item.desc}</li>\n`;
            });
            markdown += `</ul>\n\n`;
          } else {
            // Bullet list
            items.forEach((item: any) => {
              const icon = item.icon ? `${item.icon} ` : "• ";
              markdown += `- **${icon}${item.title}**: ${item.desc}\n`;
            });
            markdown += `\n`;
          }
        }
        break;
      }

      case "installation": {
        const { prerequisites, steps, envVars } = data;
        markdown += `## 🚀 Getting Started\n\n`;
        
        if (prerequisites) {
          markdown += `### Prerequisites\n\n${prerequisites}\n\n`;
        }

        if (steps && steps.length > 0) {
          markdown += `### Installation Steps\n\n`;
          steps.forEach((step: any, idx: number) => {
            markdown += `#### ${idx + 1}. ${step.title}\n`;
            if (step.cmd) {
              markdown += `\`\`\`bash\n${step.cmd}\n\`\`\`\n\n`;
            }
          });
        }

        if (envVars) {
          markdown += `### Environment Configuration\n\n`;
          markdown += `Create a \`.env\` file in the root directory of your project and include the following variables:\n\n`;
          markdown += `\`\`\`env\n${envVars}\n\`\`\`\n\n`;
        }
        break;
      }

      case "usage": {
        const { description, steps } = data;
        markdown += `## 💡 Usage\n\n`;
        if (description) {
          markdown += `${description}\n\n`;
        }
        if (steps && steps.length > 0) {
          steps.forEach((step: any) => {
            markdown += `### ${step.title}\n`;
            if (step.desc) {
              markdown += `${step.desc}\n\n`;
            }
            if (step.code) {
              markdown += `\`\`\`typescript\n${step.code}\n\`\`\`\n\n`;
            }
            if (step.gifUrl) {
              markdown += `![${step.title} Demo](${step.gifUrl})\n\n`;
            }
          });
        }
        break;
      }

      case "api-table": {
        const { endpoints } = data;
        if (endpoints && endpoints.length > 0) {
          markdown += `## 🔌 API Reference\n\n`;
          markdown += `| Method | Path | Description | Request Body | Response |\n`;
          markdown += `| :--- | :--- | :--- | :--- | :--- |\n`;
          endpoints.forEach((ep: any) => {
            const methodTag = `\`${ep.method}\``;
            markdown += `| ${methodTag} | \`${ep.path}\` | ${ep.desc} | ${ep.request ? `\`${ep.request}\`` : "N/A"} | ${ep.response ? `\`${ep.response}\`` : "N/A"} |\n`;
          });
          markdown += `\n`;
        }
        break;
      }

      case "screenshots": {
        const { items, layout } = data;
        if (items && items.length > 0) {
          markdown += `## 📸 Screenshots\n\n`;

          if (layout === "grid") {
            markdown += `<table width="100%">\n  <tr>\n`;
            items.forEach((item: any, idx: number) => {
              if (idx > 0 && idx % 2 === 0) {
                markdown += `  </tr>\n  <tr>\n`;
              }
              const widthAttr = item.width ? ` width="${item.width}"` : "";
              markdown += `    <td width="50%" align="center" valign="top">\n`;
              markdown += `      <img src="${item.url}" alt="${item.caption || "Screenshot"}"${widthAttr} />\n`;
              if (item.caption) {
                markdown += `      <br/>\n      <sub>${item.caption}</sub>\n`;
              }
              markdown += `    </td>\n`;
            });
            // Close rows
            if (items.length % 2 !== 0) {
              markdown += `    <td width="50%"></td>\n`;
            }
            markdown += `  </tr>\n</table>\n\n`;
          } else {
            // standard list
            items.forEach((item: any) => {
              const widthStyle = item.width ? ` width="${item.width}"` : "";
              markdown += `<p align="center">\n  <img src="${item.url}" alt="${item.caption || "Screenshot"}"${widthStyle} />\n`;
              if (item.caption) {
                markdown += `  <br/>\n  <sub>${item.caption}</sub>\n`;
              }
              markdown += `</p>\n\n`;
            });
          }
        }
        break;
      }

      case "mermaid": {
        const { syntax, chartType } = data;
        if (syntax) {
          markdown += `## 🗺️ System Design & Architecture\n\n`;
          markdown += `\`\`\`mermaid\n${syntax}\n\`\`\`\n\n`;
        }
        break;
      }

      case "contributing-license": {
        const { contributingText, licenseType, authorName, licenseText } = data;
        
        if (contributingText) {
          markdown += `## 🤝 Contributing\n\n${contributingText}\n\n`;
        }

        if (licenseType && licenseType !== "None") {
          markdown += `## 📄 License\n\n`;
          markdown += `[![License](https://img.shields.io/badge/License-${encodeURIComponent(licenseType)}-blue.svg)](LICENSE)\n\n`;
          markdown += `This project is licensed under the **${licenseType} License**`;
          if (authorName) {
            markdown += ` - &copy; ${new Date().getFullYear()} ${authorName}`;
          }
          markdown += `.\n\n`;
          if (licenseText) {
            markdown += `<details>\n<summary>Click to view license contract text</summary>\n\n\`\`\`text\n${licenseText}\n\`\`\`\n\n</details>\n\n`;
          }
        }
        break;
      }
    }
  });

  return markdown.trim();
}
