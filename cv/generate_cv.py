"""
Generate Ansiya K H's ATS-friendly editorial CV in both HTML (for Chrome/Edge PDF export)
and native editable OpenXML DOCX from a single verified data source.
"""

from __future__ import annotations

import html
import pathlib
import zipfile
from xml.sax.saxutils import escape as xml_escape

OUT_DIR = pathlib.Path(__file__).resolve().parent

# ==============================================================================
# SINGLE SOURCE OF TRUTH (verified against existing CVs & src/data/projects.ts)
# ==============================================================================

NAME = "ANSIYA K H"
TITLE = "PYTHON FULL STACK DEVELOPER"
LOCATION = "Kerala, India  |  Open to relocate to the UAE"
PHONE = "+91 7306595096"
EMAIL = "ansiyahussain.dev@gmail.com"

LINKS = [
    ("LinkedIn", "linkedin.com/in/ansiya-k-h-9890a32ab", "https://linkedin.com/in/ansiya-k-h-9890a32ab"),
    ("GitHub", "github.com/AnsiyaHussain", "https://github.com/AnsiyaHussain"),
    ("Portfolio", "ansiyahussain.github.io/Ansiya-portfolio", "https://ansiyahussain.github.io/Ansiya-portfolio/"),
]

SUMMARY = (
    "Python Full Stack Developer with a B.Voc in Software Development and hands-on experience building "
    "database-driven web applications using Python, Django, Django REST Framework, React, TypeScript, "
    "and PostgreSQL. Experienced in developing REST APIs, JWT authentication, role-based access control, "
    "third-party integrations, and responsive user interfaces across both freelance and contract roles. "
    "Currently expanding cloud knowledge with AWS fundamentals and actively seeking Python Developer, "
    "Django Developer, or Python Full Stack Developer opportunities in the UAE."
)

SKILLS = [
    ("Programming", "Python, JavaScript, TypeScript, SQL, HTML5, CSS3"),
    ("Backend", "Django, Django REST Framework, Flask, REST APIs, JWT Authentication, Authorization, Role-Based Access Control (RBAC)"),
    ("Frontend", "React, Vite, Responsive Web Development"),
    ("Databases", "PostgreSQL, SQLite, MongoDB, pgvector"),
    ("AI & Document Processing", "Gemini API, Embeddings, Semantic Search, Retrieval-Augmented Generation (RAG), PyMuPDF"),
    ("Tools & Platforms", "Git, GitHub, Docker, Postman, Gunicorn, Render"),
    ("Cloud", "AWS fundamentals (currently learning)"),
]

EXPERIENCE = [
    {
        "company": "Softreey IT Services",
        "role": "Python Developer",
        "meta": "Bengaluru, India  |  November 2025 – December 2025",
        "bullets": [
            "Built backend features and maintained a US-based client web application (Multifolks) using Python and Django.",
            "Integrated Stripe payment workflows and assisted with resolving API and backend integration issues.",
            "Debugged, tested, and fixed application defects while communicating directly with the client on updates and requirements.",
        ],
    },
    {
        "company": "Freelance Full Stack Developer",
        "role": "Independent",
        "meta": "Kerala, India  |  December 2024 – February 2025",
        "bullets": [
            "Guided two final-year student teams through end-to-end Python and Django full-stack web application development.",
            "Supported relational database design, REST API development, frontend-backend integration, debugging, and project documentation.",
        ],
    },
    {
        "company": "Grapesgenix Technical Solutions",
        "role": "Web Application Developer (Contract)",
        "meta": "Thrissur, India  |  August 2024 – November 2024",
        "bullets": [
            "Developed and maintained Django backend features and REST APIs, integrating them with frontend interfaces.",
            "Performed application debugging, functional testing, and issue resolution to maintain reliable feature delivery.",
            "Collaborated with team members through Git workflows, code reviews, and structured task tracking.",
        ],
    },
]

PROJECTS = [
    {
        "name": "DocuMind AI",
        "subtitle": "AI-Powered Document Search and Q&A Platform",
        "tech": "Python, Django REST Framework, React, TypeScript, PostgreSQL, pgvector, Gemini API, PyMuPDF",
        "github_label": "github.com/AnsiyaHussain/Documind-AI",
        "github_url": "https://github.com/AnsiyaHussain/Documind-AI",
        "bullets": [
            "Built a full-stack RAG pipeline covering PDF upload validation, text extraction, chunking with page-level references, and vector embeddings stored in PostgreSQL with pgvector.",
            "Implemented cosine-similarity semantic search and contextual Q&A APIs with JWT authentication and strict per-user document and conversation isolation.",
            "Developed a React and TypeScript interface for document management and interactive chat; verified backend workflows with 17 passing tests.",
        ],
    },
    {
        "name": "Cicada Rise",
        "subtitle": "Full-Stack E-Commerce Platform",
        "tech": "Python, Django, PostgreSQL, HTML5, CSS3, JavaScript, Gunicorn",
        "github_label": "github.com/AnsiyaHussain/Cicada-Rise",
        "github_url": "https://github.com/AnsiyaHussain/Cicada-Rise",
        "bullets": [
            "Developed a responsive storefront with product categories, search, size/variant selection, shopping cart, wishlist, customer accounts, and order history.",
            "Built an ERP-style administrative dashboard with role-based access control to manage products, inventory, customer orders, pricing, and review moderation.",
            "Integrated WhatsApp ordering workflows and PDF invoice generation; prepared PostgreSQL production configuration with Gunicorn.",
        ],
    },
    {
        "name": "Hotel Hive",
        "subtitle": "Hotel Management System",
        "tech": "Python, Django, PostgreSQL, HTML5, CSS3, JavaScript",
        "github_label": "github.com/AnsiyaHussain/hotel-management",
        "github_url": "https://github.com/AnsiyaHussain/hotel-management",
        "bullets": [
            "Created a centralized Django and PostgreSQL web application featuring an interactive room availability calendar with live status tracking.",
            "Implemented guest reservation records, check-in/check-out workflows, and role-based access for front-desk staff and administrators.",
            "Built automated billing, receipt generation, and revenue summary reporting to streamline daily hotel operations.",
        ],
    },
    {
        "name": "LinguaFlow",
        "subtitle": "Multilingual Voice and Translation Platform",
        "tech": "JavaScript, PHP, WordPress, REST APIs, Web Speech API, MediaRecorder API, PWA",
        "github_label": "github.com/AnsiyaHussain/LinguaFlow",
        "github_url": "https://github.com/AnsiyaHussain/LinguaFlow",
        "bullets": [
            "Built multilingual text and voice translation workflows supporting 10+ languages with browser speech recognition, synthesis, and audio recording.",
            "Designed a mobile-first Progressive Web App (PWA) with Arabic right-to-left (RTL) layout support and a saved translations notebook.",
        ],
    },
]

EDUCATION = [
    {
        "degree": "Bachelor of Vocation (B.Voc) in Software Development",
        "institution": "Carmel College, Mala — University of Calicut, Kerala, India",
        "dates": "2020 – 2023",
    }
]

TRAINING = [
    {
        "title": "Python Full Stack Development Training",
        "org": "Luminar Technolab, Kakkanad, Kerala, India",
        "dates": "September 2023 – April 2024",
    },
    {
        "title": "Certified Web Developer (Python Django)",
        "org": "NACTET Certification",
        "dates": "",
    },
    {
        "title": "Python Internship",
        "org": "LCC Computer Education, Kochi, Kerala, India",
        "dates": "February 2023 – April 2023",
    },
]

PROFESSIONAL_DEV = (
    "Currently learning AWS cloud fundamentals, cloud infrastructure concepts, and application deployment "
    "workflows relevant to Python/Django backend and full-stack development (ongoing self-study)."
)

LANGUAGES = "Malayalam (Native)  |  English (Professional)  |  Hindi (Basic)  |  Tamil (Basic)"


# ==============================================================================
# HTML BUILDER (used with headless Chromium/Edge -> searchable ATS PDF)
# ==============================================================================

def build_html() -> str:
    links_html = ' <span class="sep">|</span> '.join(
        f'<a href="{html.escape(url)}">{html.escape(label)}: {html.escape(display)}</a>'
        for label, display, url in LINKS
    )

    skills_html = "\n".join(
        f'<p class="skill-row"><span class="skill-label">{html.escape(cat)}:</span> '
        f'{html.escape(items)}</p>'
        for cat, items in SKILLS
    )

    exp_blocks = []
    for exp in EXPERIENCE:
        bullets = "\n".join(f"<li>{html.escape(b)}</li>" for b in exp["bullets"])
        heading = (
            f"{html.escape(exp['company'])} — <span class=\"role\">{html.escape(exp['role'])}</span>"
            if exp["role"] != "Independent"
            else html.escape(exp["company"])
        )
        exp_blocks.append(
            f"""
            <article class="entry">
              <div class="entry-head">
                <h3>{heading}</h3>
                <p class="entry-meta">{html.escape(exp['meta'])}</p>
              </div>
              <ul>
                {bullets}
              </ul>
            </article>
            """
        )

    proj_blocks = []
    for proj in PROJECTS:
        bullets = "\n".join(f"<li>{html.escape(b)}</li>" for b in proj["bullets"])
        proj_blocks.append(
            f"""
            <article class="entry project-entry">
              <div class="entry-head">
                <h3>{html.escape(proj['name'])} — <span class="role">{html.escape(proj['subtitle'])}</span></h3>
                <p class="entry-meta">
                  <span class="tech-line">{html.escape(proj['tech'])}</span><br />
                  <a href="{html.escape(proj['github_url'])}">{html.escape(proj['github_label'])}</a>
                </p>
              </div>
              <ul>
                {bullets}
              </ul>
            </article>
            """
        )

    edu_html = "\n".join(
        f"""
        <div class="compact-entry">
          <p class="compact-title">{html.escape(e['degree'])}</p>
          <p class="compact-meta">{html.escape(e['institution'])} &nbsp;|&nbsp; {html.escape(e['dates'])}</p>
        </div>
        """
        for e in EDUCATION
    )

    training_html = "\n".join(
        f"""
        <li>
          <strong>{html.escape(t['title'])}</strong> — {html.escape(t['org'])}{(' &nbsp;|&nbsp; ' + html.escape(t['dates'])) if t['dates'] else ''}
        </li>
        """
        for t in TRAINING
    )

    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Ansiya K H — Python Full Stack Developer CV</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 14mm 15mm 14mm 15mm;
  }}

  * {{
    box-sizing: border-box;
  }}

  html, body {{
    margin: 0;
    padding: 0;
    background: #FFFFFF;
    color: #292522;
    font-family: "Segoe UI", Calibri, Arial, sans-serif;
    font-size: 9.6pt;
    line-height: 1.48;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}

  a {{
    color: #A64F36;
    text-decoration: none;
    white-space: nowrap;
  }}

  a:hover {{
    text-decoration: underline;
  }}

  .sep {{
    color: #B6A696;
    padding: 0 3pt;
  }}

  .cv-header {{
    background: #FAF6F0;
    border-top: 3px solid #A64F36;
    border-bottom: 1px solid #D9C7B2;
    padding: 16pt 16pt 13pt 16pt;
    margin-bottom: 15pt;
  }}

  .cv-header h1 {{
    margin: 0 0 3pt 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 23pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #292522;
    line-height: 1.08;
  }}

  .cv-title {{
    margin: 0 0 8pt 0;
    font-size: 9.6pt;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: #A64F36;
    text-transform: uppercase;
  }}

  .cv-contact {{
    margin: 0 0 3pt 0;
    font-size: 8.8pt;
    color: #3A3430;
    line-height: 1.45;
  }}

  .cv-links {{
    margin: 0;
    font-size: 8pt;
    color: #5C534C;
    line-height: 1.45;
    white-space: nowrap;
  }}

  section {{
    margin-bottom: 14pt;
  }}

  h2 {{
    margin: 0 0 7pt 0;
    padding-bottom: 3pt;
    border-bottom: 1px solid #D9C7B2;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 11.6pt;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #292522;
    break-after: avoid;
    page-break-after: avoid;
  }}

  .summary {{
    margin: 0;
    color: #332E2B;
    font-size: 9.4pt;
    line-height: 1.52;
  }}

  .skill-row {{
    margin: 0 0 3.8pt 0;
    font-size: 9.2pt;
    line-height: 1.44;
    color: #332E2B;
  }}

  .skill-row:last-child {{
    margin-bottom: 0;
  }}

  .skill-label {{
    font-weight: 700;
    color: #292522;
  }}

  .entry {{
    margin-bottom: 12.5pt;
    break-inside: avoid;
    page-break-inside: avoid;
  }}

  .entry:last-child {{
    margin-bottom: 0;
  }}

  .entry-head {{
    margin-bottom: 3.5pt;
  }}

  .entry h3 {{
    margin: 0 0 1.5pt 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 10.6pt;
    font-weight: 700;
    color: #292522;
    line-height: 1.25;
  }}

  .entry h3 .role {{
    font-family: "Segoe UI", Calibri, Arial, sans-serif;
    font-size: 9.5pt;
    font-weight: 600;
    color: #A64F36;
  }}

  .entry-meta {{
    margin: 0;
    font-size: 8.3pt;
    color: #615850;
    line-height: 1.4;
  }}

  .tech-line {{
    font-weight: 600;
    color: #4D453F;
  }}

  ul {{
    margin: 0;
    padding-left: 14pt;
  }}

  li {{
    margin: 0 0 3.2pt 0;
    color: #332E2B;
    font-size: 9.25pt;
    line-height: 1.45;
  }}

  li:last-child {{
    margin-bottom: 0;
  }}

  .page-break {{
    break-before: page;
    page-break-before: always;
  }}

  .project-entry {{
    margin-bottom: 9pt;
  }}

  .project-entry ul li {{
    margin-bottom: 2.2pt;
    font-size: 9pt;
    line-height: 1.38;
  }}

  section.compact-section {{
    margin-bottom: 10pt;
  }}

  .compact-entry {{
    margin-bottom: 3pt;
    break-inside: avoid;
    page-break-inside: avoid;
  }}

  .compact-title {{
    margin: 0 0 1pt 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 10.2pt;
    font-weight: 700;
    color: #292522;
  }}

  .compact-meta {{
    margin: 0;
    font-size: 8.9pt;
    color: #5C534C;
  }}

  .training-list li {{
    margin-bottom: 2.8pt;
    font-size: 9pt;
    line-height: 1.38;
  }}

  .inline-text {{
    margin: 0;
    font-size: 9pt;
    color: #332E2B;
    line-height: 1.44;
  }}
</style>
</head>
<body>
  <header class="cv-header">
    <h1>{html.escape(NAME)}</h1>
    <p class="cv-title">{html.escape(TITLE)}</p>
    <p class="cv-contact">
      {html.escape(LOCATION)} &nbsp;|&nbsp;
      <a href="tel:{html.escape(PHONE.replace(' ', ''))}">{html.escape(PHONE)}</a> &nbsp;|&nbsp;
      <a href="mailto:{html.escape(EMAIL)}">{html.escape(EMAIL)}</a>
    </p>
    <p class="cv-links">{links_html}</p>
  </header>

  <section>
    <h2>Professional Summary</h2>
    <p class="summary">{html.escape(SUMMARY)}</p>
  </section>

  <section>
    <h2>Technical Skills</h2>
    {skills_html}
  </section>

  <section>
    <h2>Professional Experience</h2>
    {''.join(exp_blocks)}
  </section>

  <section class="page-break compact-section">
    <h2>Selected Projects</h2>
    {''.join(proj_blocks)}
  </section>

  <section class="compact-section">
    <h2>Education</h2>
    {edu_html}
  </section>

  <section class="compact-section">
    <h2>Training &amp; Certifications</h2>
    <ul class="training-list">
      {training_html}
    </ul>
  </section>

  <section class="compact-section">
    <h2>Professional Development</h2>
    <p class="inline-text">{html.escape(PROFESSIONAL_DEV)}</p>
  </section>

  <section class="compact-section">
    <h2>Languages</h2>
    <p class="inline-text">{html.escape(LANGUAGES)}</p>
  </section>
</body>
</html>
"""


# ==============================================================================
# NATIVE OPENXML .DOCX BUILDER (zero external packages, ATS-safe single column)
# ==============================================================================

class DocxBuilder:
    def __init__(self) -> None:
        self.body_parts: list[str] = []
        self.rels: list[tuple[str, str, str]] = []  # (id, type, target)
        self._next_rid = 1

    def add_hyperlink_rel(self, url: str) -> str:
        rid = f"rId{self._next_rid}"
        self._next_rid += 1
        self.rels.append((
            rid,
            "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
            url,
        ))
        return rid

    @staticmethod
    def _run(
        text: str,
        *,
        font: str = "Calibri",
        size_half_pt: int = 19,  # 9.5pt
        color: str = "332E2B",
        bold: bool = False,
        italic: bool = False,
        spacing: int | None = None,
        underline: bool = False,
    ) -> str:
        rpr = [f'<w:rFonts w:ascii="{font}" w:hAnsi="{font}" w:cs="{font}"/>']
        if bold:
            rpr.append("<w:b/>")
        if italic:
            rpr.append("<w:i/>")
        if underline:
            rpr.append('<w:u w:val="single"/>')
        rpr.append(f'<w:color w:val="{color}"/>')
        rpr.append(f'<w:sz w:val="{size_half_pt}"/>')
        rpr.append(f'<w:szCs w:val="{size_half_pt}"/>')
        if spacing is not None:
            rpr.append(f'<w:spacing w:val="{spacing}"/>')
        t = xml_escape(text)
        return f'<w:r><w:rPr>{"".join(rpr)}</w:rPr><w:t xml:space="preserve">{t}</w:t></w:r>'

    def _hyperlink(self, label: str, url: str, *, size_half_pt: int = 17, color: str = "A64F36") -> str:
        rid = self.add_hyperlink_rel(url)
        inner = self._run(label, font="Calibri", size_half_pt=size_half_pt, color=color, underline=False)
        return f'<w:hyperlink r:id="{rid}" w:history="1">{inner}</w:hyperlink>'

    def paragraph(
        self,
        inlines: list[str],
        *,
        space_before: int = 0,
        space_after: int = 60,
        line: int = 260,
        indent_left: int = 0,
        indent_hanging: int = 0,
        border_top: tuple[str, int, int] | None = None,     # (color, sz, space)
        border_bottom: tuple[str, int, int] | None = None,
        shading: str | None = None,
        keep_next: bool = False,
        page_break_before: bool = False,
        outline_level: int | None = None,
    ) -> None:
        ppr = []
        if outline_level is not None:
            ppr.append(f'<w:outlineLvl w:val="{outline_level}"/>')
        if keep_next:
            ppr.append("<w:keepNext/>")
        if page_break_before:
            ppr.append("<w:pageBreakBefore/>")
        if border_top or border_bottom:
            bdr = []
            if border_top:
                c, sz, sp = border_top
                bdr.append(f'<w:top w:val="single" w:sz="{sz}" w:space="{sp}" w:color="{c}"/>')
            if border_bottom:
                c, sz, sp = border_bottom
                bdr.append(f'<w:bottom w:val="single" w:sz="{sz}" w:space="{sp}" w:color="{c}"/>')
            ppr.append(f'<w:pBdr>{"".join(bdr)}</w:pBdr>')
        if shading:
            ppr.append(f'<w:shd w:val="clear" w:color="auto" w:fill="{shading}"/>')
        ppr.append(f'<w:spacing w:before="{space_before}" w:after="{space_after}" w:line="{line}" w:lineRule="auto"/>')
        if indent_left or indent_hanging:
            hang = f' w:hanging="{indent_hanging}"' if indent_hanging else ""
            ppr.append(f'<w:ind w:left="{indent_left}"{hang}/>')
        self.body_parts.append(f'<w:p><w:pPr>{"".join(ppr)}</w:pPr>{"".join(inlines)}</w:p>')

    def section_heading(self, text: str, *, page_break: bool = False, space_before: int = 180) -> None:
        self.paragraph(
            [self._run(text.upper(), font="Georgia", size_half_pt=22, color="292522", bold=True, spacing=24)],
            space_before=space_before,
            space_after=90,
            line=240,
            border_bottom=("D9C7B2", 6, 3),
            keep_next=True,
            page_break_before=page_break,
            outline_level=1,
        )

    def bullet(self, text: str, *, space_after: int = 44) -> None:
        self.paragraph(
            [
                self._run("•  ", font="Calibri", size_half_pt=18, color="A64F36", bold=True),
                self._run(text, font="Calibri", size_half_pt=18, color="332E2B"),
            ],
            space_before=0,
            space_after=space_after,
            line=252,
            indent_left=260,
            indent_hanging=160,
        )

    def save(self, path: pathlib.Path) -> None:
        # Static XML boilerplate
        content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>"""

        root_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>"""

        styles_xml = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:color w:val="332E2B"/>
        <w:sz w:val="18"/>
        <w:szCs w:val="18"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
</w:styles>"""

        rel_items = [
            '<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
        ]
        for rid, rtype, target in self.rels:
            rel_items.append(
                f'<Relationship Id="{rid}" Type="{rtype}" Target="{xml_escape(target)}" TargetMode="External"/>'
            )
        doc_rels = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            + "".join(rel_items)
            + "</Relationships>"
        )

        # A4 portrait (11906 x 16838 twips), margins ~13mm top/bottom (737), ~15mm left/right (850)
        sect_pr = (
            '<w:sectPr>'
            '<w:pgSz w:w="11906" w:h="16838"/>'
            '<w:pgMar w:top="740" w:right="850" w:bottom="740" w:left="850" w:header="360" w:footer="360" w:gutter="0"/>'
            '</w:sectPr>'
        )

        document_xml = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
            'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
            '<w:body>'
            + "".join(self.body_parts)
            + sect_pr
            + '</w:body></w:document>'
        )

        with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            zf.writestr("[Content_Types].xml", content_types.encode("utf-8"))
            zf.writestr("_rels/.rels", root_rels.encode("utf-8"))
            zf.writestr("word/document.xml", document_xml.encode("utf-8"))
            zf.writestr("word/styles.xml", styles_xml.encode("utf-8"))
            zf.writestr("word/_rels/document.xml.rels", doc_rels.encode("utf-8"))


def build_docx(path: pathlib.Path) -> None:
    d = DocxBuilder()

    # Header block (subtle warm ivory tint, terracotta top bar, sand bottom rule)
    d.paragraph(
        [d._run(NAME, font="Georgia", size_half_pt=40, color="292522", bold=True, spacing=36)],
        space_before=0,
        space_after=40,
        line=240,
        border_top=("A64F36", 18, 6),
        shading="FAF6F0",
        outline_level=0,
    )
    d.paragraph(
        [d._run(TITLE, font="Calibri", size_half_pt=19, color="A64F36", bold=True, spacing=42)],
        space_before=0,
        space_after=70,
        line=240,
        shading="FAF6F0",
    )
    d.paragraph(
        [
            d._run(f"{LOCATION}  |  ", size_half_pt=17, color="3A3430"),
            d._hyperlink(PHONE, f"tel:{PHONE.replace(' ', '')}", size_half_pt=17),
            d._run("  |  ", size_half_pt=17, color="615850"),
            d._hyperlink(EMAIL, f"mailto:{EMAIL}", size_half_pt=17),
        ],
        space_before=0,
        space_after=35,
        line=235,
        shading="FAF6F0",
    )

    link_runs: list[str] = []
    for idx, (label, display, url) in enumerate(LINKS):
        if idx > 0:
            link_runs.append(d._run("  |  ", size_half_pt=15, color="615850"))
        link_runs.append(d._hyperlink(f"{label}: {display}", url, size_half_pt=15))
    d.paragraph(
        link_runs,
        space_before=0,
        space_after=120,
        line=235,
        border_bottom=("D9C7B2", 6, 8),
        shading="FAF6F0",
    )

    # Professional Summary
    d.section_heading("Professional Summary", space_before=140)
    d.paragraph([d._run(SUMMARY, size_half_pt=18, color="332E2B")], space_after=80, line=258)

    # Technical Skills
    d.section_heading("Technical Skills", space_before=150)
    for cat, items in SKILLS:
        d.paragraph(
            [
                d._run(f"{cat}: ", size_half_pt=18, color="292522", bold=True),
                d._run(items, size_half_pt=18, color="332E2B"),
            ],
            space_after=38,
            line=248,
        )

    # Professional Experience
    d.section_heading("Professional Experience", space_before=160)
    for exp in EXPERIENCE:
        head_runs = [d._run(exp["company"], font="Georgia", size_half_pt=20, color="292522", bold=True)]
        if exp["role"] != "Independent":
            head_runs.append(d._run(f" — {exp['role']}", font="Calibri", size_half_pt=19, color="A64F36", bold=True))
        d.paragraph(head_runs, space_before=70, space_after=22, line=240, keep_next=True)
        d.paragraph(
            [d._run(exp["meta"], size_half_pt=16, color="615850")],
            space_after=48,
            line=230,
            keep_next=True,
        )
        for b in exp["bullets"]:
            d.bullet(b)

    # Page 2: Selected Projects
    d.section_heading("Selected Projects", page_break=True, space_before=0)
    for proj in PROJECTS:
        d.paragraph(
            [
                d._run(proj["name"], font="Georgia", size_half_pt=20, color="292522", bold=True),
                d._run(f" — {proj['subtitle']}", font="Calibri", size_half_pt=18, color="A64F36", bold=True),
            ],
            space_before=80,
            space_after=22,
            line=240,
            keep_next=True,
        )
        d.paragraph(
            [d._run(proj["tech"], size_half_pt=16, color="4D453F", bold=True)],
            space_after=12,
            line=225,
            keep_next=True,
        )
        d.paragraph(
            [d._hyperlink(proj["github_label"], proj["github_url"], size_half_pt=16)],
            space_after=48,
            line=225,
            keep_next=True,
        )
        for b in proj["bullets"]:
            d.bullet(b)

    # Education
    d.section_heading("Education", space_before=160)
    for e in EDUCATION:
        d.paragraph(
            [d._run(e["degree"], font="Georgia", size_half_pt=20, color="292522", bold=True)],
            space_before=40,
            space_after=22,
            keep_next=True,
        )
        d.paragraph(
            [d._run(f"{e['institution']}  |  {e['dates']}", size_half_pt=17, color="5C534C")],
            space_after=60,
        )

    # Training & Certifications
    d.section_heading("Training & Certifications", space_before=150)
    for t in TRAINING:
        runs = [
            d._run("•  ", size_half_pt=18, color="A64F36", bold=True),
            d._run(t["title"], size_half_pt=18, color="292522", bold=True),
            d._run(f" — {t['org']}", size_half_pt=18, color="332E2B"),
        ]
        if t["dates"]:
            runs.append(d._run(f"  |  {t['dates']}", size_half_pt=17, color="615850"))
        d.paragraph(runs, space_after=44, line=248, indent_left=260, indent_hanging=160)

    # Professional Development
    d.section_heading("Professional Development", space_before=150)
    d.paragraph([d._run(PROFESSIONAL_DEV, size_half_pt=18, color="332E2B")], space_after=60, line=255)

    # Languages
    d.section_heading("Languages", space_before=140)
    d.paragraph([d._run(LANGUAGES, size_half_pt=18, color="332E2B")], space_after=0, line=250)

    d.save(path)


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    html_path = OUT_DIR / "cv.html"
    docx_path = OUT_DIR / "Ansiya_KH_Python_Full_Stack_CV.docx"

    html_path.write_text(build_html(), encoding="utf-8")
    build_docx(docx_path)

    print(f"Wrote {html_path} ({html_path.stat().st_size} bytes)")
    print(f"Wrote {docx_path} ({docx_path.stat().st_size} bytes)")
