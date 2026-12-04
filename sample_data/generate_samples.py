"""
Sample Data Generator for LegalMind AI Hackathon Demonstration
Generates realistic fictional employment agreements for demo and testing.
"""

import os
from fpdf import FPDF if False else None  # We can generate clean text/DOCX/PDF files

SAMPLE_EMPLOYMENT_AGREEMENT_TEXT = """CONFIDENTIAL EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is made and entered into as of January 15, 2026 ("Effective Date"), by and between Nexus Tech Solutions Private Limited, a company incorporated under the laws of India, having its registered office at Cyber City, Gurugram, Haryana 122002 ("Company"), and Alex Vance, residing at 42 Park View Apartments, Bengaluru, Karnataka 560001 ("Employee").

RECITALS
WHEREAS, the Company desires to employ the Employee, and the Employee desires to accept such employment upon the terms and conditions set forth herein;

NOW, THEREFORE, in consideration of the mutual covenants contained herein, the parties agree as follows:

SECTION 1. POSITION AND DUTIES
1.1 Title and Responsibilities. The Employee is appointed as Senior Software Engineer. The Employee shall perform all duties reasonably assigned by the Engineering Director and devote full professional time, attention, and effort to the business of the Company.
1.2 Place of Work. The primary workplace shall be the Bengaluru Innovation Hub. The Employee may be required to travel up to 20% of work time.

SECTION 2. COMPENSATION AND BENEFITS
2.1 Base Salary. The Company shall pay the Employee a total gross salary of ₹24,000,000 per annum (Rupees Twenty-Four Lakhs per annum), payable in monthly installments in accordance with standard payroll practices.
2.2 Joining Bonus. The Employee shall receive a one-time joining bonus of ₹300,000 (Rupees Three Lakhs) within 30 days of the Effective Date.
2.3 Clawback Obligation. If the Employee voluntarily terminates employment or is terminated for Cause within twelve (12) months of the Effective Date, the Employee shall refund 100% of the joining bonus to the Company within 30 days of termination notice.

SECTION 3. TERM AND TERMINATION
3.1 Probation Period. The Employee shall be on probation for a period of six (6) months from the Effective Date. During probation, either party may terminate this Agreement by giving fifteen (15) days' prior written notice.
3.2 Notice Period Post-Confirmation. Following confirmation, either party may terminate employment by providing ninety (90) days' prior written notice or base salary in lieu thereof, subject to Company approval.
3.3 Termination for Cause. The Company may terminate employment immediately without notice or severance pay if the Employee engages in willful misconduct, gross negligence, material breach of confidentiality, or criminal conviction.

SECTION 4. CONFIDENTIALITY AND INTELLECTUAL PROPERTY
4.1 Proprietary Information. The Employee agrees to maintain absolute confidentiality regarding all Company source code, algorithms, client lists, trade secrets, and financial projections ("Confidential Information") during and after employment without time limitation.
4.2 Assignment of Inventions. All technical designs, software code, patents, trademarks, and innovations created, authored, or developed by the Employee during employment (whether during office hours or using personal equipment) shall be the sole and exclusive property of the Company from inception ("Work For Hire").

SECTION 5. RESTRICTIVE COVENANTS
5.1 Non-Compete Provision. For a period of twelve (12) months following termination of employment for any reason, the Employee shall not directly or indirectly engage in, perform services for, consult for, or establish any entity that competes directly with the primary line of software products offered by the Company within India.
5.2 Non-Solicitation. The Employee shall not solicit or hire any Company employee or client for eighteen (18) months post-termination.

SECTION 6. GOVERNING LAW AND DISPUTE RESOLUTION
6.1 Jurisdiction. This Agreement shall be governed by and construed in accordance with the laws of India.
6.2 Arbitration. Any dispute arising out of or in connection with this Agreement shall be resolved through binding arbitration in New Delhi under the Arbitration and Conciliation Act, 1996.
"""

SAMPLE_REVISED_AGREEMENT_TEXT = """CONFIDENTIAL EMPLOYMENT AGREEMENT (REVISED OFFER)

This Revised Employment Agreement ("Agreement") is made and entered into as of January 20, 2026 ("Effective Date"), by and between Nexus Tech Solutions Private Limited ("Company") and Alex Vance ("Employee").

RECITALS
WHEREAS, following mutual discussion, the parties wish to amend and replace the prior draft offer dated January 15, 2026;

NOW, THEREFORE, the parties agree as follows:

SECTION 1. POSITION AND DUTIES
1.1 Title and Responsibilities. The Employee is appointed as Staff Software Engineer & Technical Lead. The Employee shall report to the Vice President of Engineering.
1.2 Hybrid Workplace. The primary workplace shall be flexible hybrid (2 days in Bengaluru office, 3 days remote). Travel requirement reduced to 10%.

SECTION 2. COMPENSATION AND BENEFITS
2.1 Base Salary. The Company shall pay the Employee an updated gross salary of ₹28,000,000 per annum (Rupees Twenty-Eight Lakhs per annum).
2.2 Joining Bonus. The Employee shall receive a one-time joining bonus of ₹400,000 (Rupees Four Lakhs) within 30 days of the Effective Date.
2.3 Clawback Obligation. If the Employee voluntarily terminates employment within six (6) months of the Effective Date, the Employee shall refund 50% of the joining bonus. (Reduced from 100% / 12 months).

SECTION 3. TERM AND TERMINATION
3.1 Probation Period. The probation period is waived based on prior experience.
3.2 Notice Period. Either party may terminate employment by providing sixty (60) days' prior written notice (reduced from 90 days).
3.3 Severance Pay. If terminated without Cause after 12 months, Employee receives 2 months' base salary severance.

SECTION 4. CONFIDENTIALITY AND INTELLECTUAL PROPERTY
4.1 Proprietary Information. Employee agrees to protect Confidential Information during employment and for three (3) years post-termination.
4.2 Pre-existing Inventions. Inventions listed in Schedule A prior to employment remain Employee's personal property.

SECTION 5. RESTRICTIVE COVENANTS
5.1 Non-Compete Provision. Non-compete clause applies for six (6) months post-termination (reduced from 12 months) and is limited to direct competitors in Bengaluru regional market.
5.2 Non-Solicitation. Solicit restriction applies for twelve (12) months post-termination.

SECTION 6. GOVERNING LAW AND DISPUTE RESOLUTION
6.1 Jurisdiction. Laws of India. Courts in Bengaluru, Karnataka shall have exclusive jurisdiction.
"""

if __name__ == "__main__":
    os.makedirs("sample_data", exist_ok=True)
    with open("sample_data/employment_agreement.txt", "w", encoding="utf-8") as f:
        f.write(SAMPLE_EMPLOYMENT_AGREEMENT_TEXT)
    with open("sample_data/employment_agreement_revised.txt", "w", encoding="utf-8") as f:
        f.write(SAMPLE_REVISED_AGREEMENT_TEXT)
    print("Sample text agreements created!")
