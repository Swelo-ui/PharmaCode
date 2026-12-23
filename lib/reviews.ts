export interface StudentReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatarBg: string;
  initials: string;
  createdAt?: string;
}

const FIREBASE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "pharmacode-f95c9";

const AVATAR_GRADIENTS = [
  "from-[#4C6EF5] to-[#1A2B6B]",
  "from-[#10B981] to-[#047857]",
  "from-[#EC4899] to-[#BE185D]",
  "from-[#F59E0B] to-[#D97706]",
  "from-[#8B5CF6] to-[#6D28D9]",
  "from-[#06B6D4] to-[#0E7490]",
  "from-[#F97316] to-[#C2410C]",
  "from-[#3B82F6] to-[#1D4ED8]",
] as const;

export const CURATED_REVIEWS: StudentReview[] = [
  {
    id: "rev-1",
    name: "Sheenu Jain",
    role: "B.Pharm Sem 2 • Indore",
    rating: 5,
    comment:
      "I got this app just on time 😭.. Tq tq tq. Mere sessional me marks ekdm se spike kr gye and no backlogs anymore, HAP aur General Pharmacy ke unit notes bhot crisp hai.",
    avatarBg: "from-[#4C6EF5] to-[#1A2B6B]",
    initials: "SJ",
  },
  {
    id: "rev-5",
    name: "Vishu",
    role: "B.Pharm Sem 2 • Delhi",
    rating: 5,
    comment:
      "Bhai your unit-wise PDFs reduced my exam revision stress by 80%.. thank you ✨🙏 Sem 2 HAP II aur Physical Pharmaceutics ke notes ekdum exam-ready hai.",
    avatarBg: "from-[#8B5CF6] to-[#6D28D9]",
    initials: "VS",
  },
  {
    id: "rev-2",
    name: "Priya_404",
    role: "B.Pharm Sem 1 • Jaipur",
    rating: 4,
    comment:
      "You saved me thanku 🌷 Python BP101T samajh hi nahi aa raha tha college me, yaha ke notes aur AI Tutor se pandas aur loops ek raat me clear ho gaya.",
    avatarBg: "from-[#EC4899] to-[#BE185D]",
    initials: "PR",
  },
  {
    id: "rev-6",
    name: "Ankit Patel",
    role: "B.Pharm Sem 4 • Ahmedabad",
    rating: 4,
    comment:
      "Offline PDF viewer aur syllabus tracker kaafi smooth hai. Bas Sem 3 aur Sem 4 ke bhi saare unit PDFs jaldi daal do, baaki app top class hai 👍",
    avatarBg: "from-[#06B6D4] to-[#0E7490]",
    initials: "AP",
  },
  {
    id: "rev-3",
    name: "Sagar_67",
    role: "B.Pharm Sem 2 • Pune",
    rating: 5,
    comment:
      "This is amazing.. I am giving semester exam after completing unit 1 to 5 from here and feeling so confident. 🦕 11/10 highly suggested for NEP 2020 batch!",
    avatarBg: "from-[#10B981] to-[#047857]",
    initials: "SG",
  },
  {
    id: "rev-7",
    name: "Riya Deshmukh",
    role: "B.Pharm Sem 6 • Nagpur",
    rating: 5,
    comment:
      "PV Master Kit aur QA interview Q&A ne mere campus placement mock interview me bhot help ki. Real ICSR & MedDRA examples mil gaye ek jagah!",
    avatarBg: "from-[#F97316] to-[#C2410C]",
    initials: "RD",
  },
  {
    id: "rev-4",
    name: "Gayatri Sharma",
    role: "B.Pharm Sem 3 • Lucknow",
    rating: 5,
    comment:
      "Saved from buying expensive coaching and bulky reference books.. I can't afford those 3-4k courses, PharmaCode literally gives clean PCI unit PDFs for free 🙏",
    avatarBg: "from-[#F59E0B] to-[#D97706]",
    initials: "GS",
  },
  {
    id: "rev-8",
    name: "Karan Mehta",
    role: "D.Pharm Graduate • Bhopal",
    rating: 5,
    comment:
      "Best companion for PCI NEP 2020 syllabus. Clean UI, no annoying popups while reading notes, aur AI Tutor Hinglish me concepts samjha deta hai 💯",
    avatarBg: "from-[#3B82F6] to-[#1D4ED8]",
    initials: "KM",
  },
];

interface FirestoreValue {
  stringValue?: string;
  integerValue?: string | number;
  booleanValue?: boolean;
}

interface FirestoreDocument {
  name?: string;
  fields?: Record<string, FirestoreValue | undefined>;
}

interface FirestoreQueryEntry {
  document?: FirestoreDocument;
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  const clean = name.trim();
  if (clean.length >= 2) {
    return clean.slice(0, 2).toUpperCase();
  }
  return clean ? clean[0].toUpperCase() : "PC";
}

function getAvatarGradient(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return AVATAR_GRADIENTS[Math.abs(hash) % AVATAR_GRADIENTS.length];
}

function parseFirestoreComment(doc: FirestoreDocument): StudentReview | null {
  const fields = doc.fields ?? {};
  const approved = fields.approved?.booleanValue === true;
  const comment = (fields.comment?.stringValue ?? "").trim();

  if (!approved || !comment) {
    return null;
  }

  const rawName = (fields.name?.stringValue ?? "B.Pharm Student").trim();
  const authorName = rawName || "B.Pharm Student";
  const role = (fields.role?.stringValue ?? "B.Pharm Student").trim() || "B.Pharm Student";
  const rawRating = Number(fields.rating?.integerValue ?? 5);
  const rating = Number.isFinite(rawRating)
    ? Math.min(5, Math.max(1, Math.round(rawRating)))
    : 5;
  const createdAt = (fields.createdAt?.stringValue ?? "").trim();
  const fullName = doc.name ?? "";
  const id = fullName.split("/").pop() || `fb_${Math.abs(authorName.length)}`;

  return {
    id,
    name: authorName,
    role,
    rating,
    comment,
    avatarBg: getAvatarGradient(authorName),
    initials: getInitials(authorName),
    createdAt,
  };
}

/**
 * Fetches publicly approved comments from Firestore (`app_comments` where `approved == true`).
 * Uses the exact same REST query as the Flutter app (`AppCommentsService`) and never
 * leaks pending/unapproved entries. Falls back cleanly to `[]` if unreachable.
 */
export async function fetchApprovedFirestoreReviews(): Promise<StudentReview[]> {
  const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents:runQuery`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: "app_comments" }],
          where: {
            fieldFilter: {
              field: { fieldPath: "approved" },
              op: "EQUAL",
              value: { booleanValue: true },
            },
          },
          limit: 30,
        },
      }),
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return [];
    }

    const data: unknown = await res.json();
    if (!Array.isArray(data)) {
      return [];
    }

    const live: StudentReview[] = [];
    for (const entry of data as FirestoreQueryEntry[]) {
      if (entry?.document) {
        const parsed = parseFirestoreComment(entry.document);
        if (parsed) {
          live.push(parsed);
        }
      }
    }

    live.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
    return live;
  } catch {
    return [];
  }
}

export async function getAllStudentReviews(): Promise<{
  row1: StudentReview[];
  row2: StudentReview[];
}> {
  const live = await fetchApprovedFirestoreReviews();
  const combined = [...live, ...CURATED_REVIEWS];

  const row1: StudentReview[] = [];
  const row2: StudentReview[] = [];

  combined.forEach((review, index) => {
    if (index % 2 === 0) {
      row1.push(review);
    } else {
      row2.push(review);
    }
  });

  return { row1, row2 };
}
