import Link from "next/link";
import { SITE } from "@/lib/site";
import { BookOpen, Code2, AlertTriangle, HelpCircle, Smartphone, Layers } from "lucide-react";

const UNIT_CHAPTERS = [
    { no: "1", title: "Introduction to Python", topics: "What Python is, features, history, applications in pharmacy" },
    { no: "2", title: "Installing Python & IDE", topics: "IDEs vs text editors, installation steps, first program, Jupyter, PyCharm, VS Code" },
    { no: "3", title: "Variables & Data Types", topics: "Variables, int, float, str, bool, comments, type casting" },
    { no: "4", title: "Operators", topics: "Arithmetic, assignment, comparison, logical, precedence" },
    { no: "5", title: "Input, Output & Strings", topics: "print(), input(), indexing, slicing, string methods, f-strings" },
    { no: "6", title: "Libraries & pip", topics: "Standard vs third-party libraries, pip install, import and aliases" },
    { no: "7", title: "Case Study & Practice", topics: "Dose calculator, common errors, VSAQ, SAQ, and LAQ" },
];

const PHARMA_APPLICATIONS = [
    { area: "Data analysis", role: "Processes clinical trial data, ADR reports, and pharmacokinetic values", tool: "Pandas" },
    { area: "Data visualisation", role: "Plots dissolution profiles, calibration curves, and concentration-time graphs", tool: "Matplotlib" },
    { area: "Automation", role: "Runs repeated dose or dilution calculations, reports, and inventory checks", tool: "Python scripts" },
    { area: "Machine learning", role: "Supports drug discovery, QSAR modelling, and drug-likeness prediction", tool: "scikit-learn" },
    { area: "Hospital & pharmacy software", role: "Builds simple billing, stock, and patient-record tools", tool: "Python + database" },
];

const INSTALL_TROUBLESHOOTING = [
    { problem: "'python' is not recognised", cause: "Add Python to PATH was not ticked", fix: "Re-run the installer and tick Add Python to PATH, or add the path manually" },
    { problem: "'pip' is not recognised", cause: "PATH is not set, or pip is missing", fix: "Fix PATH, then test with python -m pip --version" },
    { problem: "Old version shows up", cause: "An older Python build is also installed", fix: "Run python3 --version or uninstall the older version" },
    { problem: "Code does not run in the IDE", cause: "Wrong interpreter selected", fix: "Select the Python version you installed as the project interpreter" },
];

const LIBRARIES = [
    { name: "math", kind: "Standard", use: "Square roots, rounding up (ceil), logarithms, and pi" },
    { name: "statistics", kind: "Standard", use: "Mean, median, and standard deviation of lab results" },
    { name: "datetime", kind: "Standard", use: "Dates and times for expiry dates and batch records" },
    { name: "random", kind: "Standard", use: "Random numbers and random sampling" },
    { name: "csv / os", kind: "Standard", use: "Reading CSV data files and working with folders" },
    { name: "numpy", kind: "Third-party", use: "Fast calculations on arrays of numbers" },
    { name: "pandas", kind: "Third-party", use: "Tables of clinical and ADR data" },
    { name: "matplotlib", kind: "Third-party", use: "Graphs such as dissolution profiles and calibration curves" },
    { name: "scipy / openpyxl", kind: "Third-party", use: "Scientific calculations and reading or writing Excel files" },
];

const COMMON_ERRORS = [
    { error: 'TypeError: can only concatenate str (not "int") to str', cause: "Adding text and a number together", fix: "Convert the value with int(), float(), or str()" },
    { error: "NameError: name 'dose' is not defined", cause: "Variable used before assignment, or misspelled", fix: "Create the variable first and check spelling and capitals" },
    { error: "ValueError: invalid literal for int() with base 10: 'abc'", cause: "Non-numeric text passed into int()", fix: "Enter digits only before converting" },
    { error: "ZeroDivisionError: division by zero", cause: "Dividing a number by zero", fix: "Make sure the divisor is not 0" },
    { error: "SyntaxError: '(' was never closed", cause: "Missing closing bracket or quote", fix: "Close every ( and \" pair" },
    { error: "TypeError: 'str' object does not support item assignment", cause: "Trying to change one character inside a string", fix: "Build a new string instead" },
];

const VSAQS = [
    { q: "Who created Python and when was it first released?", a: "Guido van Rossum created Python, and it was first released in 1991." },
    { q: "Name any four features of Python.", a: "It is easy to read, free and open source, platform independent, and dynamically typed." },
    { q: "Why is Python called an interpreted language?", a: "Its code runs line by line through an interpreter instead of being compiled into a separate executable first." },
    { q: "What is an IDE?", a: "An Integrated Development Environment puts a code editor, debugger, and run tools inside one window." },
    { q: "Why should 'Add Python to PATH' be ticked during installation?", a: "So Windows can find the python and pip commands from any terminal folder." },
    { q: "Define a variable and give one pharmacy example.", a: "A variable is a named place to store a value, such as dose_mg = 500." },
    { q: "List the four basic data types in Python.", a: "int (whole numbers), float (decimals), str (text), and bool (True or False)." },
    { q: "What is type casting? Name two type-casting functions.", a: "Type casting converts a value from one data type to another. Two common functions are int() and float()." },
    { q: "What are the outputs of print(10 // 3) and print(10 % 3)?", a: "10 // 3 prints 3 (floor division, the whole part). 10 % 3 prints 1 (modulus, the remainder)." },
    { q: "What data type does input() always return?", a: "input() always returns a string (str). Convert it with int() or float() before doing maths." },
    { q: "What is string slicing? Give one example.", a: "Slicing extracts part of a string using index positions. If name = \"Aspirin\", name[0:3] gives \"Asp\"." },
    { q: "Name two standard-library and two third-party libraries.", a: "Standard: math and statistics. Third-party: numpy and pandas." },
];

const SAQS = [
    "Compare Jupyter Notebook, PyCharm, and VS Code for a B.Pharm student.",
    "Explain arithmetic, comparison, and logical operators in Python with one small example each.",
    "Differentiate between standard libraries and third-party libraries. How do you install a third-party library using pip?",
    "Write a short Python program that takes body weight (kg) and dose per kg (mg/kg) from the user and prints the total dose.",
];

export function BP101TUnit1Notes() {
    return (
        <section
            id="unit-1-html-notes"
            className="mb-8 rounded-[18px] border border-[#DDE8FF] bg-white p-5 sm:p-7 shadow-sm"
            aria-labelledby="unit-1-notes-heading"
        >
            {/* Header & Brand Trust Metadata */}
            <header className="border-b border-[#E2E8F0] pb-4 mb-6">
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-[#3B5BDB]">
                        <BookOpen size={13} aria-hidden="true" />
                        Unit I Reading Notes
                    </span>
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#047857]">
                        BP101T · PCI NEP 2020
                    </span>
                </div>
                <h2
                    id="unit-1-notes-heading"
                    className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] leading-snug"
                >
                    BP101T Unit I Notes: Introduction to Python Programming
                </h2>
                <p className="mt-2 font-sans text-[12.5px] text-[#64748B]">
                    By{" "}
                    <Link href="/about/#editorial-process" className="font-semibold text-[#1A2B6B] hover:underline">
                        PharmaCode Academic Desk
                    </Link>{" "}
                    · Last Updated: December 25, 2026 · Cross-checked with{" "}
                    <a
                        href="https://pci.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline"
                    >
                        <cite className="not-italic">pci.gov.in</cite>
                    </a>
                </p>
                <p className="mt-3 font-sans text-[13.5px] sm:text-[14.5px] text-[#334155] leading-[1.7] answer-block">
                    Python is a high-level, interpreted, general-purpose language created by Guido van Rossum in 1991. In B.Pharm Semester 1 (BP101T), Unit I covers installing Python and an IDE, variables and data types, operators, input/output with strings, and using libraries with <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">pip</code>.
                </p>
            </header>

            {/* Unit I Roadmap */}
            <div className="mb-7">
                <h3 className="flex items-center gap-2 font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-3">
                    <Layers size={17} className="text-[#4C6EF5] shrink-0" aria-hidden="true" />
                    Unit I Chapter Roadmap (7 Parts)
                </h3>
                <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
                    <table className="w-full text-left font-sans text-[13px] text-[#334155]">
                        <thead className="bg-[#F8FAFF] text-[#1A2B6B] border-b border-[#E2E8F0]">
                            <tr>
                                <th className="py-2.5 px-3 font-bold w-12">Ch</th>
                                <th className="py-2.5 px-3 font-bold">Topic</th>
                                <th className="py-2.5 px-3 font-bold">What it covers</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {UNIT_CHAPTERS.map((ch) => (
                                <tr key={ch.no}>
                                    <td className="py-2.5 px-3 font-mono font-bold text-[#4C6EF5]">{ch.no}</td>
                                    <td className="py-2.5 px-3 font-semibold text-[#1A2B6B]">{ch.title}</td>
                                    <td className="py-2.5 px-3">{ch.topics}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 1. Applications in Pharmacy */}
            <div className="mb-7">
                <h3 className="font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-2">
                    1. Where is Python used in pharmacy and healthcare?
                </h3>
                <p className="font-sans text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.7] mb-3">
                    Pharmacy work deals with lab readings, drug safety reports, and concentration-time tables. Python handles these tasks with short scripts and ready-made libraries.
                </p>
                <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
                    <table className="w-full text-left font-sans text-[13px] text-[#334155]">
                        <thead className="bg-[#F8FAFF] text-[#1A2B6B] border-b border-[#E2E8F0]">
                            <tr>
                                <th className="py-2.5 px-3 font-bold">Application</th>
                                <th className="py-2.5 px-3 font-bold">What Python does</th>
                                <th className="py-2.5 px-3 font-bold">Common tool</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {PHARMA_APPLICATIONS.map((row) => (
                                <tr key={row.area}>
                                    <td className="py-2.5 px-3 font-semibold text-[#1A2B6B]">{row.area}</td>
                                    <td className="py-2.5 px-3">{row.role}</td>
                                    <td className="py-2.5 px-3 font-mono text-[12px] text-[#047857]">{row.tool}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 2. Installing Python & IDEs */}
            <div className="mb-7">
                <h3 className="font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-2">
                    2. Installing Python, Choosing an IDE, and First File Habits
                </h3>
                <p className="font-sans text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.7] mb-3">
                    Download Python from <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">python.org</code>, tick <strong>Add Python to PATH</strong> during setup, and verify with <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">python --version</code>. An IDE combines a code editor, debugger, and run tools in one screen, which makes fixing mistakes easier than using a plain text editor.
                </p>
                <ul className="list-disc pl-5 font-sans text-[13.5px] text-[#334155] space-y-1.5 mb-4">
                    <li><strong>Jupyter Notebook:</strong> Best for step-by-step data analysis and plotting graphs cell by cell.</li>
                    <li><strong>PyCharm:</strong> Built for larger multi-file projects.</li>
                    <li><strong>VS Code:</strong> Lightweight and flexible for scripts, notebooks, and web tools.</li>
                </ul>
                <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0] mb-4">
                    <table className="w-full text-left font-sans text-[13px] text-[#334155]">
                        <thead className="bg-[#FFF1F2] text-[#9F1239] border-b border-[#FECDD3]">
                            <tr>
                                <th className="py-2.5 px-3 font-bold">Problem</th>
                                <th className="py-2.5 px-3 font-bold">Likely reason</th>
                                <th className="py-2.5 px-3 font-bold">Fix</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {INSTALL_TROUBLESHOOTING.map((item) => (
                                <tr key={item.problem}>
                                    <td className="py-2.5 px-3 font-semibold text-[#1A2B6B]">{item.problem}</td>
                                    <td className="py-2.5 px-3">{item.cause}</td>
                                    <td className="py-2.5 px-3">{item.fix}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13px] text-[#475569] leading-[1.65]">
                    <strong>Good habits for your first files:</strong> save every script with the <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">.py</code> extension (for example, <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">dose_calculator.py</code>), use lowercase names with underscores instead of spaces, and never name a file <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">math.py</code> or <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">random.py</code> because that clashes with Python&apos;s own libraries.
                </p>
            </div>

            {/* Middle App-Exclusive Notice */}
            <div className="mb-7 rounded-[14px] border border-[#BFDBFE] bg-[#F0F7FF] px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="font-sans text-[13px] text-[#1E3A8A] leading-[1.6]">
                    <strong>Full 5-Unit Handwritten PDF, Offline Reader &amp; Complete Practical Files</strong> — free on the PharmaCode App. Reading notes below cover Unit I revision points only.
                </p>
                <a
                    href={SITE.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[10px] bg-[#1A2B6B] px-4 py-2 font-sans text-[12px] font-bold text-white hover:bg-[#2840A0] transition-colors"
                >
                    <Smartphone size={14} aria-hidden="true" />
                    Open App
                </a>
            </div>

            {/* 3. Variables, Data Types & Operators */}
            <div className="mb-7">
                <h3 className="flex items-center gap-2 font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-2">
                    <Code2 size={17} className="text-[#4C6EF5] shrink-0" aria-hidden="true" />
                    3. Variables, Data Types, Operators &amp; Strings
                </h3>
                <p className="font-sans text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.7] mb-3">
                    Python does not need a type declaration before creating a variable. Its four basic types are <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">int</code>, <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">float</code>, <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">str</code>, and <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">bool</code>. Two operators students mix up most often in exams are floor division (<code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">{"//"}</code>, whole part) and modulus (<code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">%</code>, remainder).
                </p>
                <pre className="overflow-x-auto rounded-[12px] bg-[#0F172A] p-4 font-mono text-[12.5px] text-[#E2E8F0] leading-[1.65] mb-3">
                    <code>{`drug_name = "Paracetamol"   # str
dose_mg = 500                # int
weight_kg = float(input("Enter patient weight (kg): "))
per_kg = 15.0                # float

total_dose = weight_kg * per_kg
print(f"{drug_name} dose: {total_dose} mg")`}</code>
                </pre>
                <ul className="list-disc pl-5 font-sans text-[13.5px] text-[#334155] space-y-1.5">
                    <li>String indexing starts at <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">0</code> from the left and <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">-1</code> from the right.</li>
                    <li><code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">input()</code> always returns a string, so wrap numeric inputs in <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">int()</code> or <code className="font-mono text-[12px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">float()</code> before arithmetic.</li>
                </ul>
            </div>

            {/* 4. Libraries & pip */}
            <div className="mb-7">
                <h3 className="font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-2">
                    4. Standard vs Third-Party Libraries &amp; pip
                </h3>
                <p className="font-sans text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.7] mb-3">
                    Think of <strong>standard libraries as stock</strong> already sitting inside the Python box (just <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">import</code> them). Think of <strong>third-party libraries as takeaway</strong> that you fetch first with <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1 py-0.5 rounded text-[#1A2B6B]">pip install &lt;name&gt;</code>.
                </p>
                <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
                    <table className="w-full text-left font-sans text-[13px] text-[#334155]">
                        <thead className="bg-[#ECFDF5] text-[#065F46] border-b border-[#A7F3D0]">
                            <tr>
                                <th className="py-2.5 px-3 font-bold">Library</th>
                                <th className="py-2.5 px-3 font-bold">Type</th>
                                <th className="py-2.5 px-3 font-bold">Used in pharmacy for</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {LIBRARIES.map((lib) => (
                                <tr key={lib.name}>
                                    <td className="py-2 px-3 font-mono font-bold text-[#1A2B6B]">{lib.name}</td>
                                    <td className="py-2 px-3 text-[12px] font-semibold">{lib.kind}</td>
                                    <td className="py-2 px-3">{lib.use}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 5. Common Errors */}
            <div className="mb-7">
                <h3 className="flex items-center gap-2 font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-2">
                    <AlertTriangle size={17} className="text-[#D97706] shrink-0" aria-hidden="true" />
                    5. Common Python Errors and How to Fix Them
                </h3>
                <div className="overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
                    <table className="w-full text-left font-sans text-[12.5px] sm:text-[13px] text-[#334155]">
                        <thead className="bg-[#FFFBEB] text-[#92400E] border-b border-[#FDE68A]">
                            <tr>
                                <th className="py-2.5 px-3 font-bold">Error message</th>
                                <th className="py-2.5 px-3 font-bold">Cause</th>
                                <th className="py-2.5 px-3 font-bold">Fix</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {COMMON_ERRORS.map((err) => (
                                <tr key={err.error}>
                                    <td className="py-2.5 px-3 font-mono text-[11.5px] text-[#1E3A8A]">{err.error}</td>
                                    <td className="py-2.5 px-3">{err.cause}</td>
                                    <td className="py-2.5 px-3">{err.fix}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 6. Important Exam Questions */}
            <div className="mb-6">
                <h3 className="flex items-center gap-2 font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-3">
                    <HelpCircle size={17} className="text-[#4C6EF5] shrink-0" aria-hidden="true" />
                    6. Unit I Important Exam Questions (VSAQ &amp; SAQ)
                </h3>
                <h4 className="font-display text-[14px] font-bold text-[#0F1D5C] mb-2">
                    Very Short Answer Questions (2 marks)
                </h4>
                <ol className="list-decimal pl-5 space-y-2.5 font-sans text-[13.5px] text-[#334155] leading-[1.65] mb-5">
                    {VSAQS.map((item) => (
                        <li key={item.q}>
                            <strong className="text-[#1A2B6B]">{item.q}</strong>{" "}
                            <span>{item.a}</span>
                        </li>
                    ))}
                </ol>
                <h4 className="font-display text-[14px] font-bold text-[#0F1D5C] mb-2">
                    Short Answer Questions for Practice (5 marks)
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#334155]">
                    {SAQS.map((q) => (
                        <li key={q}>{q}</li>
                    ))}
                </ul>
            </div>

            {/* Bottom App-Exclusive Callout */}
            <footer className="rounded-[14px] border border-[#DDE8FF] bg-[#F8FAFF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                    <p className="font-display text-[15px] font-extrabold text-[#1A2B6B]">
                        Full 5-Unit Handwritten PDF, Offline Reader &amp; Complete Practical Files
                    </p>
                    <p className="font-sans text-[12.5px] text-[#475569]">
                        Available free inside the PharmaCode App (all 251 pages of BP101T with diagrams, solved programs, and sample papers). Spot a mistake in these notes?{" "}
                        <Link href="/contact/" className="font-semibold text-[#2563EB] hover:underline">
                            Report it here
                        </Link>
                        .
                    </p>
                </div>
                <a
                    href={SITE.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#4C6EF5] px-5 py-2.5 font-sans text-[13px] font-bold text-white hover:bg-[#3B5BDB] transition-colors"
                >
                    <Smartphone size={15} aria-hidden="true" />
                    Get Full PDF in App
                </a>
            </footer>
        </section>
    );
}
