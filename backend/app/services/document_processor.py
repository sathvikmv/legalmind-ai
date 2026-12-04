import os
import hashlib
import re
from typing import List, Dict, Any
import fitz  # PyMuPDF
import docx

class DocumentProcessor:
    @staticmethod
    def calculate_file_hash(file_path: str) -> str:
        hasher = hashlib.sha256()
        with open(file_path, 'rb') as f:
            buf = f.read(65536)
            while len(buf) > 0:
                hasher.update(buf)
                buf = f.read(65536)
        return hasher.hexdigest()

    @staticmethod
    def extract_text_with_pages(file_path: str) -> List[Dict[str, Any]]:
        """
        Extract text from PDF, DOCX, or TXT file with page numbers.
        Returns a list of dicts: [{'page_number': 1, 'text': '...'}]
        """
        ext = os.path.splitext(file_path)[1].lower()
        pages = []

        if ext == ".pdf":
            doc = fitz.open(file_path)
            for page_idx in range(len(doc)):
                page = doc.load_page(page_idx)
                text = page.get_text("text").strip()
                if text:
                    pages.append({
                        "page_number": page_idx + 1,
                        "text": text
                    })
            doc.close()
        elif ext in [".docx", ".doc"]:
            doc = docx.Document(file_path)
            full_text = "\n".join([p.text for p in doc.paragraphs if p.text.strip()])
            # For DOCX, split into page-like chunks (~500 words per page)
            paragraphs = full_text.split("\n\n")
            current_page_text = []
            current_word_count = 0
            page_num = 1
            for p in paragraphs:
                word_count = len(p.split())
                if current_word_count + word_count > 450 and current_page_text:
                    pages.append({"page_number": page_num, "text": "\n".join(current_page_text)})
                    page_num += 1
                    current_page_text = [p]
                    current_word_count = word_count
                else:
                    current_page_text.append(p)
                    current_word_count += word_count
            if current_page_text:
                pages.append({"page_number": page_num, "text": "\n".join(current_page_text)})
        else:
            # Fallback TXT
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                content = f.read()
            # Split into ~500 word pages
            lines = content.split("\n")
            current_page_lines = []
            current_word_count = 0
            page_num = 1
            for line in lines:
                word_count = len(line.split())
                if current_word_count + word_count > 450 and current_page_lines:
                    pages.append({"page_number": page_num, "text": "\n".join(current_page_lines)})
                    page_num += 1
                    current_page_lines = [line]
                    current_word_count = word_count
                else:
                    current_page_lines.append(line)
                    current_word_count += word_count
            if current_page_lines:
                pages.append({"page_number": page_num, "text": "\n".join(current_page_lines)})

        if not pages:
            pages = [{"page_number": 1, "text": "Empty document."}]

        return pages

    @staticmethod
    def segment_clauses(pages: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Segment text into logical clauses based on Section/Article/Clause headers or paragraphs.
        """
        segmented = []
        clause_counter = 1

        for page in pages:
            p_num = page["page_number"]
            text = page["text"]
            
            # Match section headers like "SECTION 1", "Clause 2.1", "1.1 Title", "ARTICLE III"
            lines = text.split("\n")
            current_clause_title = f"Clause {clause_counter}"
            current_clause_text = []

            for line in lines:
                line_str = line.strip()
                if not line_str:
                    continue
                header_match = re.match(r'^(SECTION|ARTICLE|CLAUSE|\d+\.\d+|\d+\.)\s*(.*)', line_str, re.IGNORECASE)
                if header_match and len(current_clause_text) > 0:
                    # Save existing clause
                    segmented.append({
                        "clause_identifier": current_clause_title,
                        "text": "\n".join(current_clause_text),
                        "page_number": p_num
                    })
                    clause_counter += 1
                    current_clause_title = line_str[:60]
                    current_clause_text = [line_str]
                else:
                    current_clause_text.append(line_str)
            
            if current_clause_text:
                segmented.append({
                    "clause_identifier": current_clause_title if current_clause_title else f"Clause {clause_counter}",
                    "text": "\n".join(current_clause_text),
                    "page_number": p_num
                })
                clause_counter += 1

        return segmented
