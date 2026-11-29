import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Award,
  BookOpen,
  Calendar,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit,
  Heart,
  Info,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Settings,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  User,
  Users,
  X,
  Eye,
  BookMarked,
  HelpCircle,
  FileText,
  AlertTriangle,
  LogOut,
  Sliders,
  Handshake,
  Copy,
  RefreshCw,
  Search,
  Filter,
  Globe,
  ChevronDown,
  ExternalLink
} from 'lucide-react';

const supabase = createClient(
  'https://ftzjxryhothsrmpiadyw.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0emp4cnlob3Roc3JtcGlhZHl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExMTUxOTAsImV4cCI6MjA5NjY5MTE5MH0.5HjZk2ZqkdSEPc-f0XoHftXvBAvLibeVNGaZ-xlsS5Y'
);

// --- SEED / DEFAULT DATA ---

const parseLocalDate = (dateStr: string) => {
  if (!dateStr) return new Date();
  const clean = String(dateStr).trim().replace(/\//g, '-');
  const parts = clean.split('-');
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      const d = parseInt(parts[2], 10);
      if (!isNaN(y) && !isNaN(m) && !isNaN(d)) return new Date(y, m, d);
    } else if (parts[2].length === 4) {
      const m = parseInt(parts[0], 10) - 1;
      const d = parseInt(parts[1], 10);
      const y = parseInt(parts[2], 10);
      if (!isNaN(y) && !isNaN(m) && !isNaN(d)) return new Date(y, m, d);
    }
  }
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? new Date() : d;
};

const DEFAULT_POPUP = {
  enabled: false,
  title: "2026 Scholarship Application Deadline",
  message: "Attention students and families! HAMPCO, Inc. is now accepting scholarship applications for 2026. Ten $1,500.00 scholarships will be awarded to high school seniors in Senate District 34. All completed packets must be submitted to the HAMPCO Office by March 31, 2026.",
  buttonText: "Download Application Guidelines",
  buttonLink: "#scholarships",
  bgColor: "red" // red, black, blue, slate
};

const DEFAULT_EVENTS = [
  {
    id: "e1",
    title: "Summer Youth Art Classes",
    date: "2026-06-15",
    endDate: "2026-07-20",
    time: "1:00 - 3:00 PM",
    location: "HAMPCO Office, Monroe, LA",
    description: "Nurturing the creative minds of youth ages 8-15 through immersive painting, sculpture, and sketching instruction. Materials and refreshments are fully provided.",
    category: "Arts & Culture"
  },
  {
    id: "e2",
    title: "5 Steps to a Healthier You",
    date: "2026-07-02",
    endDate: "2026-07-02",
    time: "Various Times",
    location: "Various locations - See schedule",
    description: "An interactive community wellness program detailing the 5 steps to a healthier you. Classes are held at various times and locations.",
    category: "Health & Nutrition"
  },
  {
    id: "e3",
    title: "Teen & Family Financial Literacy Seminar",
    date: "2026-07-18",
    endDate: "2026-07-18",
    time: "10:00 AM - 12:00 PM",
    location: "HAMPCO Office, 1116 Jackson Street",
    description: "Mastering life skills including balancing a checkbook, high-yield savings plans, budgeting basics, and smart debt avoidance for teens and parents.",
    category: "Education & Skills"
  },
  {
    id: "e4",
    title: "Diamonds in the Rough: Leadership Circle",
    date: "2026-08-05",
    endDate: "2026-08-05",
    time: "11:00 AM - 1:30 PM",
    location: "HAMPCO Headquarters, Monroe, LA",
    description: "An elegant mentorship module addressing social etiquette, business introductions, confident job interviews, table manners, and self-presentation.",
    category: "Leadership"
  },
  {
    id: "e5",
    title: "Academic Heritage Quiz Bowl XIV",
    date: "2026-01-31",
    endDate: "2026-01-31",
    time: "TBA",
    location: "Jefferson Elementary School, Monroe, LA",
    description: "HAMPCO's 14th Annual Academic Heritage Quiz Bowl â€” celebrating academic excellence and cultural heritage for District 34 students. Participants compete in knowledge challenges across multiple disciplines.",
    category: "Education & Skills"
  },
  {
    id: "e6",
    title: "Walk Around the Block for Autism",
    date: "2026-04-04",
    endDate: "2026-04-04",
    time: "All Day",
    location: "Monroe, LA",
    description: "Wanda's Abounding Grace presents the Walk Around the Block for Autism â€” a 5K fun run and community festival hosted in partnership with HAMPCO, Inc. Join us in raising awareness and support for the autism community.",
    category: "Health & Nutrition"
  },
  { 
    id: "fl_w1", 
    title: "Financial Literacy â€“ Registration & Orientation / Week 1", 
    date: "2026-06-16", 
    endDate: "2026-06-16", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Orientation & Topics: Money Matters â€“ Budgeting, Money Matter â€“ budgeting Review (Bio Part 2). All classes held at HAMPCO, INC. Call 318 361-2050 and ask for Irma or Mary.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w2", 
    title: "Financial Literacy â€“ Week 2: Financial Goals Review", 
    date: "2026-06-23", 
    endDate: "2026-06-23", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Financial Goals Review â€“ Scams â€“ Prevent Financial Exploitation. All classes held at HAMPCO, INC. Call 318 361-2050 and ask for Irma or Mary.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w3", 
    title: "Financial Literacy â€“ Week 3: Owning Your Own Home", 
    date: "2026-06-30", 
    endDate: "2026-06-30", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Owning your own HOME â€“ Grants, Escrow, Taxes & Insurance. Guest speakers: Brenda & Ellen Hill & Ginger McGrew. All classes held at HAMPCO, INC.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w4", 
    title: "Financial Literacy â€“ Week 4: Pay Yourself First", 
    date: "2026-07-07", 
    endDate: "2026-07-07", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Pay Yourself First â€“ How & when to save â€“ Investments. Guest speaker: Blake. All classes held at HAMPCO, INC.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w5", 
    title: "Financial Literacy â€“ Week 5: Understanding Credit & Personal Statements", 
    date: "2026-07-14", 
    endDate: "2026-07-14", 
    time: "5:30 PM", 
    location: "HAMPCO, INC. (Oliver Rd), 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Understanding your Credit Report â€“ Preparing A Personal Financial Statement. Guest speakers: Bankers in Retail, Commercial & Business Banking of First Horizon â€“ One on One with Students. All classes held at HAMPCO, INC.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w6", 
    title: "Financial Literacy â€“ Week 6: Bank On It", 
    date: "2026-07-21", 
    endDate: "2026-07-21", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Bank On It â€“ How to Handle A checking Account. All classes held at HAMPCO, INC.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w7", 
    title: "Financial Literacy â€“ Week 7: Legal Terms & Matters in Banking", 
    date: "2026-07-28", 
    endDate: "2026-07-28", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Understanding Legal Terms/Matters in Banking â€“ Questions on POA, POD on accounts, Disability-SSI, Wills, Estates, inherited real estate, adjudicated real estate, etc. Guest speakers: Brenda & Guest Attorney. All classes held at HAMPCO, INC.", 
    category: "Education & Skills" 
  },
  { 
    id: "fl_w8", 
    title: "Financial Literacy â€“ Week 8: Review", 
    date: "2026-08-04", 
    endDate: "2026-08-04", 
    time: "5:30 PM", 
    location: "HAMPCO, INC., 1116 Jackson Street, Monroe, LA 71202", 
    description: "Topics: Review â€“ Pick up invites & gowns. All classes held at HAMPCO, INC.", 
    category: "Education & Skills" 
  },
  {
    id: "fl_grad",
    title: "Financial Literacy Graduation Ceremony",
    date: "2026-08-15",
    endDate: "2026-08-15",
    time: "9:00 AM (Graduates arrive at 8:00 AM)",
    location: "Mt. Zion Family Life Center, Monroe, LA 71202",
    description: "After completion of the classes, a graduation ceremony will be held for the participants & their Guest. Place: Mt. Zion Family Life Center. Graduates arrive at 8:00 a.m. for photos - the ceremony begins at 9:00 a.m. (SHARP)",
    category: "Education & Skills"
  }
];

const DEFAULT_GALLERIES = [
  {
    id: "g1",
    title: "Community Events & Outreach",
    description: "Highlights from HAMPCO's ongoing community outreach, partnership events, and program activities across Monroe and District 34.",
    coverImage: "https://hampcoinc.org/assets/images/mbr-1-1145x763.jpeg",
    images: [
      { id: "img1", url: "https://hampcoinc.org/assets/images/mbr-1-1145x763.jpeg", title: "HAMPCO Community Program" },
      { id: "img2", url: "https://hampcoinc.org/assets/images/241098519663670581.jpg-1145x859.jpeg", title: "Community Outreach Event" },
      { id: "img3", url: "https://hampcoinc.org/assets/images/7847306721117133195.jpg-1151x863.jpeg", title: "Program Activity Session" },
      { id: "img4", url: "https://hampcoinc.org/assets/images/20230211-105618-1224x569.jpeg", title: "HAMPCO Community Gathering" }
    ]
  },
  {
    id: "g2",
    title: "Diamonds in the Rough",
    description: "Youth learning essential social etiquette, cooking skills, financial basics, handwriting, and leadership traits through the Diamonds in the Rough program.",
    coverImage: "https://hampcoinc.org/assets/images/diamonds-welcome.jpg-1151x863.jpeg",
    images: [
      { id: "img5", url: "https://hampcoinc.org/assets/images/diamonds-welcome.jpg-1151x863.jpeg", title: "Welcome & Orientation" },
      { id: "img6", url: "https://hampcoinc.org/assets/images/diamonds-cooking-1.jpg-1151x1535.jpeg", title: "Cooking Skills Workshop" },
      { id: "img7", url: "https://hampcoinc.org/assets/images/diamonds-cooking-activity.jpg-1151x1535.jpeg", title: "Hands-On Cooking Activity" }
    ]
  },
  {
    id: "g3",
    title: "2025 Scholarship Recipients",
    description: "Celebrating HAMPCO's 2025 scholarship award recipients and their remarkable academic achievements across Senate District 34.",
    coverImage: "https://hampcoinc.org/assets/images/2025-hampco-scholarship-recipients.png-1260x1890.png",
    images: [
      { id: "img8", url: "https://hampcoinc.org/assets/images/2025-hampco-scholarship-recipients.png-1260x1890.png", title: "2025 Scholarship Recipients" },
      { id: "img9", url: "https://hampcoinc.org/assets/images/3076924166095057197.jpg-1080x1440.jpeg", title: "Scholarship Ceremony" },
      { id: "img10", url: "https://hampcoinc.org/assets/images/3289226372557020078-1.jpg-1080x1440.jpeg", title: "Award Presentation" },
      { id: "img11", url: "https://hampcoinc.org/assets/images/6401712878863134708.jpg-1151x1535.jpeg", title: "Recipients Group Photo" },
      { id: "img12", url: "https://hampcoinc.org/assets/images/8830806826656549172.jpg-1080x1440.jpeg", title: "Scholarship Celebration" },
      { id: "img13", url: "https://hampcoinc.org/assets/images/2815443489463160275.jpg-1151x1535.jpeg", title: "Class of 2025 Honorees" }
    ]
  }
];

const DEFAULT_SITE_CONTENT = {
  // Hero section
  heroTitle: "Empowering Families. \nBuilding Stronger Communities.",
  heroSubtitle: "HAMPCO, Inc. is dedicated to acts of socioeconomic elevation, teen mentorship, art nourishment, healthcare outreach, and financial literacy. We serve as a pillar of assistance for high-potential, underserved citizens across our region.",
  
  // About section
  aboutTitle: "An Anti-Poverty Force in Monroe, Louisiana",
  aboutDesc1: "Helping Assist Multi-Purpose Community Organizations (HAMPCO, Inc.) was established in 1992 and officially incorporated as a 501(c)(3) non-profit organization in 1997.",
  aboutDesc2: "Our creation was driven by the collaborative vision of Representative Willie Hunter, Jr., who sought a dedicated fiscal agent to manage and monitor state general fund allocations targeting social services and poverty reduction in House Representative District 17.",
  
  // Contact details
  officeHours: "10:00 AM to 2:00 PM",
  officeDays: "Tuesday, Wednesday, and Thursday",
  hqAddressLine1: "1116 Jackson Street",
  hqAddressLine2: "Monroe, LA 71202",
  mailingAddressLine1: "Post Office Box 4481",
  mailingAddressLine2: "Monroe, LA 71211-4481",
  phoneMain: "(318) 361-2025",
  phoneAlt: "Alt Contacts: (318) 237-0855 / (318) 361-2050",
  contactEmail: "carrie.simon.hampco@gmail.com",
  
  // Scholarships Section
  scholarshipTitle: "HAMPCO Scholarship Program",
  scholarshipSubtitle: "Senate District 34",
  scholarshipDesc: "Every year, Hampco does scholarships to selected deserving high school seniors accepted into a qualified college, university, or technical institution. Applications are vetted by local community volunteers based on academic progress, civic service, and financial necessity.",
  scholarshipReqsText: "Senior student residing within District 34\nOfficial transcript & proof of college acceptance required"
};

export default function App() {
  // --- STATE ---
  const [popup, setPopup] = useState(() => {
    const saved = localStorage.getItem('hampco_popup');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Safeguard: Convert old colors 'emerald' or 'amber' to brand-new 'red' color
      if (parsed.bgColor === 'emerald' || parsed.bgColor === 'amber') {
        parsed.bgColor = 'red';
      }
      // Force disable old scholarship announcement
      parsed.enabled = false;
      return parsed;
    }
    return { ...DEFAULT_POPUP, enabled: false };
  });
  
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('hampco_events');
    if (saved) {
      let parsed: any[] = JSON.parse(saved);
      // Migrate: filter out old events to force reload updated versions
      parsed = parsed.filter((e: any) => e.id !== 'e7' && e.id !== 'e1' && e.id !== 'e2' && !e.id.startsWith('fl_'));
      const savedIds = new Set(parsed.map((e: any) => e.id));
      const missing = DEFAULT_EVENTS.filter(e => !savedIds.has(e.id));
      return missing.length > 0 ? [...parsed, ...missing] : parsed;
    }
    return DEFAULT_EVENTS;
  });

  const [siteContent, setSiteContent] = useState(() => {
    const saved = localStorage.getItem('hampco_site_content');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_CONTENT;
  });

  const [adminTab, setAdminTab] = useState("events");

  const [galleries, setGalleries] = useState(() => {
    const saved = localStorage.getItem('hampco_galleries');
    return saved ? JSON.parse(saved) : DEFAULT_GALLERIES;
  });

  const [publicEventFilter, setPublicEventFilter] = useState<"upcoming" | "all">("upcoming");
  const [publicCategoryFilter, setPublicCategoryFilter] = useState<string>("All");
  const [showPopup, setShowPopup] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [adminError, setAdminError] = useState("");
  
  // Navigation active state
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Gallery view controls
  const [selectedGalleryId, setSelectedGalleryId] = useState("all");
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);

  // Admin states for adding/editing
  const [editingEventId, setEditingEventId] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: "", date: "", endDate: "", time: "", location: "", description: "", category: "General"
  });

  const [newGallery, setNewGallery] = useState({
    title: "", description: "", coverImage: ""
  });
  const [activeAdminGalleryId, setActiveAdminGalleryId] = useState("");
  const [newImage, setNewImage] = useState({ url: "", title: "" });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [editingImage, setEditingImage] = useState<{ galleryId: string; imageId: string; title: string; url: string } | null>(null);
  const [expandedGalleryId, setExpandedGalleryId] = useState<string>("");

  // CMS Organization & Productivity State
  const [contentSubTab, setContentSubTab] = useState<"hero" | "about" | "scholarship" | "contact">("hero");
  const [eventSearchQuery, setEventSearchQuery] = useState("");
  const [eventCategoryFilter, setEventCategoryFilter] = useState("All");
  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [selectedAdminGalleryId, setSelectedAdminGalleryId] = useState<string>("g1");
  const [isNewGalleryModalOpen, setIsNewGalleryModalOpen] = useState(false);
  const [contactsSearchQuery, setContactsSearchQuery] = useState("");
  const [isAddingPhoto, setIsAddingPhoto] = useState(false);

  // Contact form submission feedback
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  // MySQL Database management & status
  const [saveStatus, setSaveStatus] = useState<string>("");
  const [contactsList, setContactsList] = useState<any[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const isInitialLoadDoneRef = useRef(false);
  const saveTimeoutRef = useRef<{ [key: string]: any }>({});

  const saveSectionToDb = (section: string, data: any) => {
    if (!adminAuthenticated) return;
    if (saveTimeoutRef.current[section]) {
      clearTimeout(saveTimeoutRef.current[section]);
    }
    setSaveStatus("Saving changes to MySQL...");
    saveTimeoutRef.current[section] = setTimeout(async () => {
      try {
        const res = await fetch('/api/api.php?action=save_section', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ section, data })
        });
        if (res.ok) {
          setSaveStatus("Saved to MySQL");
          setTimeout(() => setSaveStatus(""), 2500);
        } else if (res.status === 401) {
          setAdminAuthenticated(false);
          setSaveStatus("Session expired. Please log in again.");
          setTimeout(() => setSaveStatus(""), 4000);
        } else {
          setSaveStatus("Database save error (" + res.status + ")");
          setTimeout(() => setSaveStatus(""), 4000);
        }
      } catch (err) {
        console.error("Save error:", err);
        setSaveStatus("Saved locally");
        setTimeout(() => setSaveStatus(""), 2500);
      }
    }, 400);
  };

  const loadContacts = async () => {
    setLoadingContacts(true);
    try {
      const res = await fetch('/api/api.php?action=get_contacts', { credentials: 'same-origin' });
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setContactsList(json.contacts || []);
        }
      }
    } catch (err) {
      console.warn("Failed to load contacts:", err);
    } finally {
      setLoadingContacts(false);
    }
  };

  const syncAllToDatabase = async () => {
    if (!adminAuthenticated) return;
    setSaveStatus("Syncing all content to MySQL...");
    try {
      await Promise.all([
        fetch('/api/api.php?action=save_section', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ section: 'popup', data: popup })
        }),
        fetch('/api/api.php?action=save_section', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ section: 'events', data: events })
        }),
        fetch('/api/api.php?action=save_section', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ section: 'galleries', data: galleries })
        }),
        fetch('/api/api.php?action=save_section', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ section: 'site_content', data: siteContent })
        })
      ]);
      setSaveStatus("All sections synced to MySQL!");
      setTimeout(() => setSaveStatus(""), 3500);
    } catch {
      setSaveStatus("Failed to sync to database");
      setTimeout(() => setSaveStatus(""), 3500);
    }
  };

  // Initial load from MySQL database
  useEffect(() => {
    const loadFromDb = async () => {
      try {
        const res = await fetch('/api/api.php?action=get_all');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            let hasExistingData = false;
            if (json.data.popup) {
              const p = typeof json.data.popup === 'string' ? JSON.parse(json.data.popup) : json.data.popup;
              setPopup(p);
              localStorage.setItem('hampco_popup', JSON.stringify(p));
              hasExistingData = true;
            }
            if (json.data.events) {
              const ev = typeof json.data.events === 'string' ? JSON.parse(json.data.events) : json.data.events;
              if (Array.isArray(ev)) {
                setEvents(ev);
                localStorage.setItem('hampco_events', JSON.stringify(ev));
                hasExistingData = true;
              }
            }
            if (json.data.galleries) {
              const g = typeof json.data.galleries === 'string' ? JSON.parse(json.data.galleries) : json.data.galleries;
              if (Array.isArray(g)) {
                setGalleries(g);
                localStorage.setItem('hampco_galleries', JSON.stringify(g));
                hasExistingData = true;
              }
            }
            if (json.data.site_content) {
              const sc = typeof json.data.site_content === 'string' ? JSON.parse(json.data.site_content) : json.data.site_content;
              setSiteContent(sc);
              localStorage.setItem('hampco_site_content', JSON.stringify(sc));
              hasExistingData = true;
            }

            if (!hasExistingData && adminAuthenticated) {
              // First-time database initialization: seed with default data
              syncAllToDatabase();
            }
          }
        } else {
          console.warn("Failed to load content from MySQL API: HTTP", res.status);
        }
      } catch (err) {
        console.warn("Failed to reach MySQL API:", err);
      } finally {
        isInitialLoadDoneRef.current = true;
      }
    };

    loadFromDb();
  }, []);

  // --- PERSISTENCE EFFECT ---
  useEffect(() => {
    localStorage.setItem('hampco_popup', JSON.stringify(popup));
    if (isInitialLoadDoneRef.current && adminAuthenticated) {
      saveSectionToDb('popup', popup);
    }
  }, [popup, adminAuthenticated]);

  useEffect(() => {
    localStorage.setItem('hampco_events', JSON.stringify(events));
    if (isInitialLoadDoneRef.current && adminAuthenticated) {
      saveSectionToDb('events', events);
    }
  }, [events, adminAuthenticated]);

  useEffect(() => {
    localStorage.setItem('hampco_galleries', JSON.stringify(galleries));
    if (isInitialLoadDoneRef.current && adminAuthenticated) {
      saveSectionToDb('galleries', galleries);
    }
  }, [galleries, adminAuthenticated]);

  useEffect(() => {
    localStorage.setItem('hampco_site_content', JSON.stringify(siteContent));
    if (isInitialLoadDoneRef.current && adminAuthenticated) {
      saveSectionToDb('site_content', siteContent);
    }
  }, [siteContent, adminAuthenticated]);

  // Trigger popup modal on load if enabled
  useEffect(() => {
    if (popup.enabled) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [popup.enabled]);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Reveal admin panel only when URL hash is #admin
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminMode(true);
        setTimeout(() => {
          document.getElementById('admin-panel')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  // Scroll-reveal: add .visible to .reveal* elements when they enter the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
      { threshold: 0.05 }
    );
    document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible), .reveal-scale:not(.visible)').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [events, galleries, publicEventFilter, publicCategoryFilter, selectedGalleryId]);

  // Scroll to section helper
  const scrollToSection = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Restore an existing server session when the admin panel is opened
  useEffect(() => {
    if (!isAdminMode || adminAuthenticated) return;
    fetch('/api/api.php?action=session', { credentials: 'same-origin' })
      .then(r => r.json())
      .then(j => { if (j && j.authenticated) setAdminAuthenticated(true); })
      .catch(() => {});
  }, [isAdminMode]);

  // --- ADMIN ACTIONS ---
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError("");
    try {
      const res = await fetch('/api/api.php?action=login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setAdminAuthenticated(true);
        setAdminPassword("");
      } else {
        setAdminError(json.error || "Login failed. Please try again.");
      }
    } catch {
      setAdminError("Cannot reach the server. Please try again.");
    }
  };

  const handleLogout = () => {
    fetch('/api/api.php?action=logout', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
    setAdminAuthenticated(false);
    setAdminPassword("");
    setIsAdminMode(false);
    history.replaceState(null, '', window.location.pathname);
    scrollToSection('home');
  };

  // Popup configuration updates
  const updatePopupConfig = (field, value) => {
    setPopup(prev => ({ ...prev, [field]: value }));
  };

  // Event actions
  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.date || !newEvent.description) {
      alert("Please enter title, date, and description.");
      return;
    }

    if (editingEventId) {
      setEvents(prev => prev.map(evt => evt.id === editingEventId ? { ...newEvent, id: editingEventId } : evt));
      setEditingEventId(null);
    } else {
      const added = { ...newEvent, id: "event_" + Date.now() };
      setEvents(prev => [added, ...prev]);
    }

    // Reset fields & close form
    setNewEvent({ title: "", date: "", endDate: "", time: "", location: "", description: "", category: "General" });
    setIsEventFormOpen(false);
  };

  const handleEditEventClick = (evt) => {
    setAdminTab("events");
    setEditingEventId(evt.id);
    setNewEvent({ ...evt });
    setIsEventFormOpen(true);
    setTimeout(() => {
      document.getElementById("edit-event-form")?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDeleteEvent = (id) => {
    if (confirm("Are you sure you want to delete this event?")) {
      setEvents(prev => prev.filter(evt => evt.id !== id));
    }
  };

  const handleDuplicateEvent = (evt) => {
    const copy = { ...evt, id: "event_" + Date.now(), title: evt.title + " (Copy)" };
    setEvents(prev => {
      const idx = prev.findIndex(e => e.id === evt.id);
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
  };

  // Gallery actions
  const handleCreateGallery = (e) => {
    e.preventDefault();
    if (!newGallery.title || !newGallery.description) {
      alert("Please fill in the gallery title and description.");
      return;
    }
    const cover = newGallery.coverImage || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800";
    const addedGallery = {
      id: "gal_" + Date.now(),
      title: newGallery.title,
      description: newGallery.description,
      coverImage: cover,
      images: []
    };
    setGalleries(prev => [...prev, addedGallery]);
    setSelectedAdminGalleryId(addedGallery.id);
    setActiveAdminGalleryId(addedGallery.id);
    setNewGallery({ title: "", description: "", coverImage: "" });
    setIsNewGalleryModalOpen(false);
  };

  const handleDeleteGallery = (id) => {
    if (confirm("Are you sure you want to delete this entire gallery?")) {
      setGalleries(prev => {
        const next = prev.filter(g => g.id !== id);
        if (selectedAdminGalleryId === id) {
          setSelectedAdminGalleryId(next[0]?.id || "");
        }
        return next;
      });
      if (selectedGalleryId === id) setSelectedGalleryId("all");
      if (activeAdminGalleryId === id) setActiveAdminGalleryId("");
    }
  };

  const handleAddImageToGallery = (e) => {
    e.preventDefault();
    if (!activeAdminGalleryId) {
      alert("Please select a gallery to add photos to.");
      return;
    }
    if (!newImage.url || !newImage.title) {
      alert("Please enter photo URL and a caption.");
      return;
    }

    setGalleries(prev => prev.map(gal => {
      if (gal.id === activeAdminGalleryId) {
        return {
          ...gal,
          images: [...gal.images, { id: "img_" + Date.now(), url: newImage.url, title: newImage.title }]
        };
      }
      return gal;
    }));

    setNewImage({ url: "", title: "" });
  };

  const handleSaveImageEdit = () => {
    if (!editingImage) return;
    setGalleries(prev => prev.map(gal =>
      gal.id !== editingImage.galleryId ? gal : {
        ...gal,
        images: gal.images.map(img =>
          img.id !== editingImage.imageId ? img : { ...img, title: editingImage.title, url: editingImage.url }
        )
      }
    ));
    setEditingImage(null);
  };

  const handleDeleteImageFromGallery = (galleryId, imageId) => {
    if (confirm("Remove this image?")) {
      setGalleries(prev => prev.map(gal => {
        if (gal.id === galleryId) {
          return {
            ...gal,
            images: gal.images.filter(img => img.id !== imageId)
          };
        }
        return gal;
      }));
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSuccess(true);
    try {
      await fetch('/api/api.php?action=contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
    } catch (err) {
      console.warn("Contact form database submission error:", err);
    }
    setContactForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => {
      setContactSuccess(false);
    }, 5000);
  };

  const handleFileUpload = async (file: File): Promise<string | null> => {
    setUploadingImage(true);
    setUploadError("");

    // Try native cPanel PHP file upload first
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/api.php?action=upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.url) {
          return json.url;
        }
      }
    } catch {
      // Fallback to Supabase if PHP upload isn't reachable
    }

    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `gallery/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      const { data, error } = await supabase.storage
        .from('gallery-images')
        .upload(path, file, { cacheControl: '3600', upsert: false });

      if (error) {
        setUploadError(
          error.message.toLowerCase().includes('bucket')
            ? 'Storage not configured. Upload directly on cPanel or configure Supabase storage.'
            : `Upload failed: ${error.message}`
        );
        return null;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('gallery-images')
        .getPublicUrl(data.path);

      return publicUrl;
    } catch {
      setUploadError("Upload failed. Please check your internet connection.");
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  // Helper to determine popup colors reflecting brand redesign (Red & Black only)
  const getPopupColorClasses = (color) => {
    switch (color) {
      case 'red':
      case 'emerald':
      case 'rose':
        return {
          bg: 'bg-red-600',
          btn: 'bg-red-600 hover:bg-red-700 text-white',
          badge: 'bg-red-100 text-red-800'
        };
      case 'slate':
      case 'charcoal':
        return {
          bg: 'bg-neutral-800',
          btn: 'bg-neutral-800 hover:bg-neutral-950 text-white',
          badge: 'bg-neutral-100 text-neutral-800'
        };
      case 'blue':
      case 'black':
      case 'amber':
      default:
        return {
          bg: 'bg-neutral-950',
          btn: 'bg-neutral-900 hover:bg-black text-white border border-neutral-700',
          badge: 'bg-neutral-100 text-neutral-900'
        };
    }
  };

  // CMS Filtered datasets
  // Featured event: the next upcoming event, shown in the hero card
  const [highlightEventId, setHighlightEventId] = useState<string>("");
  const featuredEvent: any = [...events]
    .filter((evt: any) => parseLocalDate(evt.endDate || evt.date).setHours(23,59,59,999) >= Date.now())
    .sort((a: any, b: any) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime())[0];

  const goToEvent = (id: string) => {
    setActiveTab("events");
    const el = document.getElementById(`event-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setHighlightEventId(id);
    setTimeout(() => setHighlightEventId(""), 3000);
  };

  const filteredEvents = events.filter((evt: any) => {
    const q = eventSearchQuery.toLowerCase();
    const matchesSearch = !eventSearchQuery || 
      (evt.title && evt.title.toLowerCase().includes(q)) ||
      (evt.location && evt.location.toLowerCase().includes(q)) ||
      (evt.description && evt.description.toLowerCase().includes(q));
    const matchesCat = eventCategoryFilter === "All" || evt.category === eventCategoryFilter;
    return matchesSearch && matchesCat;
  });

  const filteredContacts = contactsList.filter((c: any) => {
    if (!contactsSearchQuery) return true;
    const q = contactsSearchQuery.toLowerCase();
    return (c.name && c.name.toLowerCase().includes(q)) ||
           (c.email && c.email.toLowerCase().includes(q)) ||
           (c.message && c.message.toLowerCase().includes(q));
  });

  const currentAdminGallery = galleries.find(g => g.id === selectedAdminGalleryId) || galleries[0] || {
    id: "g1",
    title: "Default Gallery",
    description: "",
    coverImage: "",
    images: []
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans flex flex-col selection:bg-red-600 selection:text-white">
      
      {/* --- TOP ANNOUNCEMENT BAR --- */}
      <div className="bg-neutral-950 text-neutral-300 text-xs py-2 px-4 flex justify-between items-center z-40 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center space-x-3 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 bg-red-600/90 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
              Notice
            </span>
            <span className="truncate text-neutral-300 font-medium">
              {popup.enabled ? `${popup.title}: ${popup.message.substring(0, 95)}...` : "Official Portal of HAMPCO, Inc. â€¢ Helping Assist Multi-Purpose Community Organizations"}
            </span>
          </div>
          <div className="flex items-center space-x-4 ml-4 shrink-0 text-[11px]">
            <span className="hidden md:inline-flex items-center text-neutral-400 font-medium">
              <Phone className="w-3 h-3 mr-1.5 text-red-400" />
              (318) 361-2050
            </span>
            <span className="hidden sm:inline text-neutral-700">â€¢</span>
            {popup.enabled ? (
              <button 
                onClick={() => setShowPopup(true)} 
                className="text-red-400 hover:text-red-300 font-bold whitespace-nowrap hover:underline transition-colors"
              >
                Read Announcement &rarr;
              </button>
            ) : (
              <button
                onClick={() => scrollToSection("scholarships")}
                className="text-red-400 hover:text-red-300 font-bold whitespace-nowrap hover:underline transition-colors"
              >
                2026 Scholarships Open &rarr;
              </button>
            )}
          </div>
        </div>
      </div>

      {/* --- HEADER --- */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md shadow-[0_1px_3px_0_rgba(0,0,0,0.05),0_1px_2px_0_rgba(0,0,0,0.02)] border-b border-neutral-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand with enhanced styling */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollToSection("home")}>
            <div className="relative">
              <img 
                src="hampco-logo.png" 
                alt="HAMPCO, Inc. - Building Stronger Communities" 
                className="h-12 sm:h-14 md:h-15 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const fallbackEl = document.getElementById('brand-fallback');
                  if (fallbackEl) fallbackEl.style.display = 'flex';
                }}
              />
              {/* Fallback component rendering when logo image is missing/not loaded */}
              <div id="brand-fallback" style={{ display: 'none' }} className="items-center space-x-3">
                <div className="w-11 h-11 bg-neutral-950 rounded-xl flex items-center justify-center text-white border-b-4 border-red-600 shadow-md">
                  <span className="font-extrabold text-lg text-white">H</span>
                </div>
                <div>
                  <h1 className="text-xl font-black text-neutral-950 tracking-tight leading-none font-display">
                    HAMPCO <span className="text-red-600">Inc.</span>
                  </h1>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mt-0.5">
                    Building Stronger Communities
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Nav - Modern Corporate Pill Design */}
          <nav className="hidden lg:flex items-center space-x-1 bg-neutral-100/70 p-1.5 rounded-full border border-neutral-200/70">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "programs", label: "Programs" },
              { id: "partners", label: "Partners" },
              { id: "events", label: "Events" },
              { id: "gallery", label: "Galleries" },
              { id: "contact", label: "Contact" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all duration-200 ${
                  activeTab === tab.id 
                    ? "bg-neutral-950 text-white shadow-sm" 
                    : "text-neutral-600 hover:text-neutral-950 hover:bg-white/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Call to Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <button 
              onClick={() => scrollToSection("scholarships")}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md shadow-red-600/20 hover:shadow-lg hover:shadow-red-600/30 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              Scholarships
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white/98 backdrop-blur-lg shadow-xl px-5 py-6 space-y-2 absolute w-full left-0 animate-fadeIn">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About HAMPCO" },
              { id: "programs", label: "Our Programs" },
              { id: "partners", label: "Partners & Sponsors" },
              { id: "events", label: "Upcoming Events" },
              { id: "gallery", label: "Community Galleries" },
              { id: "contact", label: "Contact & Address" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id 
                    ? "bg-neutral-950 text-white shadow-sm" 
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <div className="pt-4 border-t border-neutral-200 flex flex-col space-y-2">
              <button 
                onClick={() => scrollToSection("scholarships")}
                className="w-full text-center bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md shadow-red-600/20"
              >
                Apply for 2026 Scholarship
              </button>
            </div>
          </div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative bg-gradient-to-b from-black via-neutral-950 to-black text-white overflow-hidden py-20 sm:py-28">
        {/* Subtle mesh background grid */}
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* Ambient atmospheric lighting orbs */}
        <div className="animate-orb-a absolute right-0 top-1/4 w-[600px] h-[600px] bg-red-600 rounded-full blur-[140px] opacity-[0.16] translate-x-1/4 pointer-events-none"></div>
        <div className="animate-orb-b absolute left-0 bottom-0 w-[500px] h-[500px] bg-neutral-800 rounded-full blur-[130px] opacity-[0.18] -translate-x-1/4 pointer-events-none"></div>
        <div className="animate-orb-c absolute left-1/2 top-0 w-[400px] h-[400px] bg-red-900 rounded-full blur-[120px] opacity-[0.12] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

        {/* Decorative architectural circle rings */}
        <div className="animate-spin-slow absolute right-16 top-16 w-64 h-64 border border-white/[0.04] rounded-full pointer-events-none"></div>
        <div className="animate-spin-slow absolute right-16 top-16 w-96 h-96 border border-red-500/[0.05] rounded-full pointer-events-none" style={{ animationDirection: 'reverse', animationDuration: '36s' }}></div>

        {/* Subtle rising particles */}
        {[
          { size: 3, left: '8%',  delay: '0s',   dur: '9s',  px: '12px'  },
          { size: 2, left: '22%', delay: '1.5s', dur: '11s', px: '-8px'  },
          { size: 4, left: '38%', delay: '3s',   dur: '8s',  px: '20px'  },
          { size: 2, left: '55%', delay: '0.8s', dur: '13s', px: '-15px' },
          { size: 3, left: '70%', delay: '2.2s', dur: '10s', px: '10px'  },
          { size: 2, left: '84%', delay: '4s',   dur: '12s', px: '-20px' },
          { size: 3, left: '92%', delay: '1s',   dur: '7s',  px: '5px'   },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute bottom-0 rounded-full bg-red-500/30 pointer-events-none"
            style={{
              width: p.size, height: p.size,
              left: p.left,
              ['--px' as any]: p.px,
              animation: `particle-rise ${p.dur} linear ${p.delay} infinite`,
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-7">
            {/* Mission Pill Badge */}
            <div className="hero-fade-1 inline-flex items-center space-x-2.5 bg-white/[0.06] border border-white/10 backdrop-blur-md px-4 py-2 rounded-full text-red-400 text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-white font-semibold">501(c)(3) Non-Profit</span>
              <span className="text-neutral-500">â€¢</span>
              <span className="text-red-400 font-extrabold uppercase tracking-wider text-[11px]">Est. 1992 â€¢ Monroe, Louisiana</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-fade-2 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] font-display text-white">
              {siteContent.heroTitle.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br className="hidden sm:inline" />}
                  {i === 1 ? (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-amber-200">
                      {line}
                    </span>
                  ) : (
                    line
                  )}
                </React.Fragment>
              ))}
            </h1>

            {/* Subtitle description */}
            <p className="hero-fade-3 text-base sm:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed">
              {siteContent.heroSubtitle}
            </p>

            {/* CTA Action Buttons */}
            <div className="hero-fade-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={() => scrollToSection("programs")}
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/40 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2.5 text-sm"
              >
                <span>Explore Community Programs</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-bold px-7 py-4 rounded-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center text-sm backdrop-blur-sm"
              >
                Our 30-Year History
              </button>
            </div>

            {/* Modern Corporate Metric Cards */}
            <div className="hero-fade-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3.5 backdrop-blur-sm hover:border-red-500/30 transition-colors">
                <h4 className="text-2xl sm:text-3xl font-black text-white font-display">400K<span className="text-red-500">+</span></h4>
                <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider mt-0.5">Citizens Served</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3.5 backdrop-blur-sm hover:border-red-500/30 transition-colors">
                <h4 className="text-2xl sm:text-3xl font-black text-white font-display">30<span className="text-red-500">+</span></h4>
                <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider mt-0.5">Years Active</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3.5 backdrop-blur-sm hover:border-red-500/30 transition-colors">
                <h4 className="text-2xl sm:text-3xl font-black text-white font-display">35<span className="text-red-500">+</span></h4>
                <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider mt-0.5">Programs Run</p>
              </div>
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3.5 backdrop-blur-sm hover:border-red-500/30 transition-colors">
                <h4 className="text-2xl sm:text-3xl font-black text-white font-display">60<span className="text-red-500">+</span></h4>
                <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider mt-0.5">Careers Built</p>
              </div>
            </div>
          </div>

          {/* Right Hero Card Panel - Corporate Glass Card */}
          <div className="hero-right lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer soft glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-red-600/30 via-neutral-900/20 to-transparent rounded-3xl blur-xl"></div>
              
              <div className="relative bg-neutral-950/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden p-6 shadow-2xl shadow-black/60 space-y-5">
                
                {/* Visual Header with Brand Symbol */}
                <div className="relative h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-950 to-red-950/40 flex items-center justify-center border border-white/5">
                  <img 
                    src="hampco-icon.png" 
                    alt="HAMPCO heart and hands icon"
                    className="w-28 h-28 object-contain invert drop-shadow-[0_10px_20px_rgba(220,38,38,0.25)] transition-transform duration-500 hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
                  <div className="absolute top-3 right-3 bg-white/[0.08] backdrop-blur-md border border-white/10 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    Community Focus
                  </div>
                  <div className="absolute bottom-3 left-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                    Guiding Motto
                  </div>
                </div>

                {/* Mission Statement */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white flex items-center font-display">
                    <Heart className="animate-heartbeat w-5 h-5 text-red-500 mr-2 shrink-0 fill-red-500" />
                    Building Stronger Communities
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed font-normal">
                    HAMPCO channels vital resources directly to the grassroots level â€” offering scholarship funds, adolescent etiquette circles, youth art classes, and generational financial independence.
                  </p>
                </div>

                {/* Featured Event Live Card */}
                {featuredEvent ? (
                  <div className="bg-neutral-950/70 p-4 rounded-2xl border border-white/10 hover:border-red-500/40 transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                        <span className="text-[10px] text-red-400 uppercase tracking-widest font-black">Featured Upcoming Event</span>
                      </div>
                      <span className="text-[10px] bg-red-600/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded-full font-bold">
                        {featuredEvent.category || "Community"}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm text-white font-bold leading-snug line-clamp-2">
                        {featuredEvent.title}
                      </h4>
                      <p className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-red-400" />
                        <span>
                          {parseLocalDate(featuredEvent.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          {featuredEvent.time && featuredEvent.time !== "TBA" ? ` â€¢ ${featuredEvent.time}` : ""}
                        </span>
                      </p>
                    </div>

                    <button
                      onClick={() => goToEvent(featuredEvent.id)}
                      className="w-full text-center bg-white/10 hover:bg-red-600 text-white text-xs font-bold py-2.5 rounded-xl border border-white/10 hover:border-red-600 transition-all duration-200 flex items-center justify-center space-x-1.5"
                    >
                      <span>View Event Details & RSVP</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : popup.enabled ? (
                  <div className="bg-neutral-950/70 p-4 rounded-2xl border border-white/10 hover:border-red-500/40 transition-all flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
                      <div>
                        <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Latest Alert</p>
                        <p className="text-xs text-white font-bold truncate max-w-[150px] sm:max-w-[200px]">
                          {popup.title}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowPopup(true)}
                      className="text-red-400 text-xs font-bold hover:underline shrink-0"
                    >
                      Details &rarr;
                    </button>
                  </div>
                ) : null}

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- ABOUT HAMPCO & HISTORY --- */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            <div className="reveal-left lg:col-span-5 space-y-6">
              <div className="text-red-600 font-extrabold text-sm uppercase tracking-wider flex items-center">
                <Info className="w-4 h-4 mr-2" />
                Who We Are
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-neutral-950 leading-tight">
                {siteContent.aboutTitle}
              </h3>
              
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                {siteContent.aboutDesc1}
              </p>
              
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                {siteContent.aboutDesc2}
              </p>

              <div className="bg-neutral-50 p-6 rounded-2xl border-l-4 border-red-600 space-y-3">
                <h4 className="text-neutral-900 font-extrabold text-base">District & State Coordination</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Initially focusing as an anti-poverty entity for the indigent, destitute, illiterate, and underemployed, HAMPCO now works side-by-side with local and state governments to champion long-term civic excellence.
                </p>
              </div>
            </div>

            <div className="reveal-right lg:col-span-7 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="reveal-scale delay-100 bg-neutral-50 p-6 rounded-2xl space-y-3 border border-neutral-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-black text-neutral-950">Education Focus</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Providing back-to-school supplies, cursive writing skill tutoring, homework assistance, and essential time-management skills for youth.
                  </p>
                </div>

                <div className="reveal-scale delay-200 bg-neutral-50 p-6 rounded-2xl space-y-3 border border-neutral-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 text-neutral-900 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-black text-neutral-950">Teen Mentorship</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Addressing peer pressure, social etiquette, grooming, physical health, and self-esteem through direct, supportive interaction.
                  </p>
                </div>

                <div className="reveal-scale delay-200 bg-neutral-50 p-6 rounded-2xl space-y-3 border border-neutral-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-black text-neutral-950">Financial Literacy</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Instructing high school sophomores and parents on budgeting, checkbook balancing, and reducing systemic cycles of poverty.
                  </p>
                </div>

                <div className="reveal-scale delay-300 bg-neutral-50 p-6 rounded-2xl space-y-3 border border-neutral-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 text-neutral-900 flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-black text-neutral-950">Health Support</h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Sponsoring regional nutritional instruction, community wellness walks, and youth-focused clinical guidelines.
                  </p>
                </div>

              </div>

              {/* Board and Staff Panel redesigned with red/black gradients */}
              <div className="bg-gradient-to-r from-neutral-900 to-black text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-neutral-800">
                <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
                  <div>
                    <h4 className="text-xl font-extrabold tracking-tight">Our Leadership & Counsel</h4>
                    <p className="text-xs text-neutral-400 italic">Building Stronger Communities since 1992</p>
                  </div>
                  <div className="mt-2 md:mt-0 bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded uppercase tracking-wider">
                    Executive Board
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-1.5">Board of Directors</p>
                    <ul className="space-y-1 text-neutral-300">
                      <li><strong>Willie Hunter, Jr.</strong> â€“ President</li>
                      <li><strong>Larry Wilson</strong> â€“ Vice President</li>
                      <li><strong>Stacy Newbill</strong> â€“ Secretary</li>
                      <li><strong>Gary Hicks</strong> â€“ Treasurer</li>
                      <li><strong>Constance Collins</strong> â€“ Board Member</li>
                      <li><strong>Mona H. Gibbs</strong> â€“ Board Member</li>
                    </ul>
                  </div>
                  <div className="mt-4 sm:mt-0">
                    <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-1.5">Administrative Staff</p>
                    <ul className="space-y-1 text-neutral-300">
                      <li><strong>Carrie Simon</strong> â€“ Executive Director</li>
                      <li><strong>Irma Allen</strong> â€“ Assistant Executive Director</li>
                      <li><strong>Brenda Johnson</strong> â€“ Financial Consultant</li>
                    </ul>
                    <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mt-3 mb-1">Key Community Partners</p>
                    <p className="text-neutral-300 text-[11px]">S.C.O.R.E. Senior Center & BK Mentoring Boxing Academy</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* --- PROGRAMS DEEP DIVE SECTION --- */}
      <section id="programs" className="py-24 bg-neutral-50/70 border-t border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-red-600 font-extrabold text-xs uppercase tracking-wider bg-red-50 border border-red-200/60 px-3.5 py-1.5 rounded-full">
              <Award className="w-3.5 h-3.5" />
              Community Empowerment Programs
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight font-display">
              Actionable Initiatives Built For Sustained Impact
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base font-normal max-w-2xl mx-auto">
              HAMPCO provides structured, year-round pathways toward academic achievement, youth life readiness, physical health, and generational wealth building.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

            {/* Program 1 */}
            <div className="reveal-scale delay-100 bg-white rounded-3xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-neutral-200/80 overflow-hidden hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-neutral-950">
                <img 
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600" 
                  alt="Summer Youth Art Classes"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent"></div>
                <div className="absolute top-3.5 right-3.5 bg-red-600/90 backdrop-blur-sm text-white font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Arts & Youth
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-neutral-950 font-display group-hover:text-red-600 transition-colors">
                    Summer Youth Art Classes
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Nurturing creative minds across Monroe. Self-expression boosts clinical self-esteem, provides constructive stress outlets, and expands horizons in the creative economy.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex justify-between items-center text-xs text-neutral-500">
                  <span className="flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1 text-neutral-400" /> Annual Summer Series</span>
                  <span className="font-extrabold text-red-600 bg-red-50 px-2 py-0.5 rounded-full text-[11px]">Ages 8-15</span>
                </div>
              </div>
            </div>

            {/* Program 2 */}
            <div className="reveal-scale delay-200 bg-white rounded-3xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-neutral-200/80 overflow-hidden hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-neutral-950">
                <img 
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600" 
                  alt="Nutrition & Cooking"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent"></div>
                <div className="absolute top-3.5 right-3.5 bg-emerald-700/90 backdrop-blur-sm text-white font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Health & Wellness
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-neutral-950 font-display group-hover:text-red-600 transition-colors">
                    5 Steps to a Healthier You
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Interactive community wellness workshops led by nutritional instructors. Learn budget-friendly meal preparation, diabetes mitigation, and heart-healthy lifestyle routines.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex justify-between items-center text-xs text-neutral-500">
                  <span className="flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1 text-neutral-400" /> Ongoing Clinics</span>
                  <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full text-[11px]">Free Workshops</span>
                </div>
              </div>
            </div>

            {/* Program 3 */}
            <div className="reveal-scale delay-300 bg-white rounded-3xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-neutral-200/80 overflow-hidden hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-neutral-950">
                <img 
                  src="https://hampcoinc.org/assets/images/diamonds-cooking-1.jpg-1151x1535.jpeg" 
                  alt="Diamonds in the Rough program participants"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent"></div>
                <div className="absolute top-3.5 right-3.5 bg-rose-600/90 backdrop-blur-sm text-white font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Youth Leadership
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-neutral-950 font-display group-hover:text-red-600 transition-colors">
                    Diamonds in the Rough
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Mentoring boys and girls in essential social graces. Curriculum covers formal table etiquette, public speaking confidence, cursive writing, and peer support.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex justify-between items-center text-xs text-neutral-500">
                  <span className="flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1 text-neutral-400" /> Cohort Based</span>
                  <span className="font-extrabold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full text-[11px]">Youth & Teens</span>
                </div>
              </div>
            </div>

            {/* Program 4 */}
            <div className="reveal-scale delay-400 bg-white rounded-3xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-neutral-200/80 overflow-hidden hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-neutral-950">
                <img 
                  src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=600" 
                  alt="Financial literacy teaching"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent"></div>
                <div className="absolute top-3.5 right-3.5 bg-neutral-950/90 border border-white/15 backdrop-blur-sm text-white font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  Financial Literacy
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-neutral-950 font-display group-hover:text-red-600 transition-colors">
                    Financial Literacy Courses
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Demystifying personal banking. Students are taught to construct monthly household budgets, master checking & savings, understand credit reports, and navigate mortgage readiness.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex justify-between items-center text-xs text-neutral-500">
                  <span className="flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1 text-neutral-400" /> 8-Week Series</span>
                  <span className="font-extrabold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded-full text-[11px]">Free Materials</span>
                </div>
              </div>
            </div>

          </div>

          {/* Program 5 - Flagship Scholarships Spotlight Card */}
          <div id="scholarships" className="reveal-scale delay-500 bg-gradient-to-br from-black via-neutral-950 to-red-950 text-white rounded-3xl shadow-2xl shadow-black/20 border border-white/10 overflow-hidden hover:border-red-500/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Image & Award Callout */}
              <div className="lg:col-span-5 relative bg-neutral-950 min-h-[300px] lg:min-h-full">
                <img
                  src="https://hampcoinc.org/assets/images/3076924166095057197.jpg-1080x1440.jpeg"
                  alt="HAMPCO Scholarship Ceremony"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-neutral-950/90 via-neutral-950/40 to-transparent"></div>
                <div className="absolute top-5 left-5 bg-red-600 text-white font-black text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-lg">
                  Flagship Endowment
                </div>
                
                {/* Metric pill overlay */}
                <div className="absolute bottom-5 left-5 right-5 bg-neutral-950/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-red-400 tracking-wider">Annual Allocation</span>
                    <h4 className="text-2xl font-black text-white font-display">10 Ã— $1,500</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Total Fund</span>
                    <h4 className="text-2xl font-black text-amber-400 font-display">$15,000</h4>
                  </div>
                </div>
              </div>

              {/* Scholarship Details & Requirements */}
              <div className="p-8 sm:p-10 lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 text-[11px] text-amber-300 font-extrabold uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3.5 py-1 rounded-full">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span>{siteContent.scholarshipSubtitle || "Louisiana Senate District 34 Educational Grants"}</span>
                  </div>
                  
                  <h3 className="text-3xl sm:text-4xl font-black text-white font-display leading-tight">
                    {siteContent.scholarshipTitle || "High School Senior Scholarship Program"}
                  </h3>
                  
                  <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                    {siteContent.scholarshipDesc || "Ten $1,500.00 scholarships are awarded annually to graduating high school seniors across Louisiana Senate District 34 to support university and vocational college enrollment."}
                  </p>
                  
                  {/* Styled Requirements Container */}
                  <div className="bg-white/[0.05] border border-white/10 backdrop-blur-md p-5 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-red-400" />
                        Application Guidelines & Eligibility:
                      </h4>
                      <span className="text-[10px] text-red-400 font-bold uppercase">Due March 31</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
                      {siteContent.scholarshipReqsText.split('\n').filter(line => line.trim() !== '').map((req, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-1.5"></span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer and Call to Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div className="text-xs text-neutral-400">
                    <span className="block font-medium text-neutral-300">Physical Office Submission:</span>
                    <span>1116 Jackson St, Monroe â€¢ {siteContent.officeDays}, {siteContent.officeHours}</span>
                  </div>
                  <button 
                    onClick={() => scrollToSection("contact")}
                    className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase px-7 py-3.5 rounded-full tracking-wider text-center shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                  >
                    Request Application Packet &rarr;
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* --- COMMUNITY PARTNERS & SPONSORS --- */}
      <section id="partners" className="py-16 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="reveal text-center mb-10 space-y-3">
            <span className="text-red-600 font-extrabold text-xs uppercase tracking-widest bg-red-50 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <Handshake className="w-4 h-4" />
              Community Partners
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight">
              Organizations We Serve & Support
            </h3>
            <p className="text-neutral-500 text-sm font-light max-w-2xl mx-auto">
              HAMPCO proudly collaborates with these organizations to deliver community impact across Northeast Louisiana.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {[
              { name: "Academic Heritage Quiz Bowl", desc: "Annual academic competition for District 34 schools celebrating heritage and scholarship excellence.", category: "Education" },
              { name: "NELA Sickle Cell Anemia Foundation", desc: "Northeast Louisiana chapter supporting sickle cell disease awareness and patient resources.", category: "Health" },
              { name: "Wanda's Abounding Grace", desc: "Walk Around the Block for Autism â€” 5K fun run and community festival held each spring.", category: "Community" },
              { name: "Town of Richwood Juneteenth Celebration", desc: "Annual Juneteenth event honoring freedom and Black culture across the region.", category: "Culture" },
              { name: "Renaissance Movement Committee", desc: "Hosts the annual Black History Parade honoring legacy and achievements of the Black community.", category: "Culture" },
              { name: "United Minds of Joint Action Association", desc: "Juneteenth coalition bringing together community organizations for shared celebration and action.", category: "Community" },
            ].map((partner, i) => (
              <div key={i} className={`reveal-scale bg-neutral-50 border border-neutral-200 rounded-xl p-5 hover:border-red-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 delay-${Math.min(i * 100, 500)}`}>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Handshake className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="text-[10px] text-red-600 font-bold uppercase tracking-wider">{partner.category}</span>
                    <h4 className="text-sm font-bold text-neutral-950 mt-0.5 leading-snug">{partner.name}</h4>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{partner.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Donate CTA */}
          <div className="bg-gradient-to-r from-neutral-900 to-black rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-neutral-800">
            <div className="text-center sm:text-left">
              <h4 className="text-white font-bold text-lg">Support HAMPCO's Community Work</h4>
              <p className="text-neutral-400 text-xs mt-1">Your donation directly funds scholarships, youth programs, and vital outreach initiatives.</p>
            </div>
            <a
              href="https://www.paypal.com/donate/?hosted_button_id=263KFG6V9F8HC"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3 rounded-xl text-sm uppercase tracking-wider transition-all shrink-0 flex items-center space-x-2 shadow-lg"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate via PayPal</span>
            </a>
          </div>

        </div>
      </section>

      {/* --- UPCOMING EVENTS DYNAMIC SECTION --- */}
      <section id="events" className="py-24 bg-gradient-to-b from-white via-neutral-50/60 to-white relative border-t border-neutral-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {(() => {
            const upcomingList = [...events]
              .filter((evt: any) => parseLocalDate(evt.endDate || evt.date).setHours(23,59,59,999) >= Date.now())
              .sort((a: any, b: any) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime());

            const allList = [...events]
              .sort((a: any, b: any) => parseLocalDate(b.date).getTime() - parseLocalDate(a.date).getTime());

            const baseList = publicEventFilter === "upcoming" ? upcomingList : allList;
            const displayedEvents = publicCategoryFilter === "All" 
              ? baseList 
              : baseList.filter((e: any) => e.category === publicCategoryFilter);

            const categories = ["All", "Education & Skills", "Health & Nutrition", "Arts & Culture", "Leadership", "Scholarship"];

            const getCategoryStyle = (cat: string) => {
              switch (cat) {
                case "Education & Skills":
                  return "bg-neutral-950 text-white border-neutral-950";
                case "Health & Nutrition":
                  return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
                case "Arts & Culture":
                  return "bg-red-50 text-red-700 border-red-200/80";
                case "Scholarship":
                  return "bg-amber-50 text-amber-800 border-amber-200/80";
                case "Leadership":
                  return "bg-rose-50 text-rose-700 border-rose-200/80";
                default:
                  return "bg-neutral-100 text-neutral-700 border-neutral-200";
              }
            };

            return (
              <>
                {/* Header with Eyebrow and Description */}
                <div className="reveal flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-red-600 font-extrabold text-xs uppercase tracking-wider bg-red-50 border border-red-200/60 px-3 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5" />
                      Community Calendar & Events
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight font-display">
                      {publicEventFilter === "upcoming" ? "Upcoming Programs & Events" : "All Community Events"}
                    </h2>
                    <p className="text-neutral-500 text-sm max-w-xl font-normal leading-relaxed">
                      Explore HAMPCO's schedule of youth mentorship circles, financial workshops, health wellness walks, and academic competitions.
                    </p>
                  </div>

                  {/* Segmented Control Toggle: Upcoming vs All */}
                  <div className="flex items-center bg-neutral-200/70 p-1.5 rounded-full border border-neutral-200 self-start md:self-auto shrink-0 shadow-inner">
                    <button
                      type="button"
                      onClick={() => setPublicEventFilter("upcoming")}
                      className={`px-4 py-2 rounded-full text-xs font-extrabold tracking-wide transition-all duration-200 ${
                        publicEventFilter === "upcoming"
                          ? "bg-white text-neutral-950 shadow-sm"
                          : "text-neutral-600 hover:text-neutral-950"
                      }`}
                    >
                      Upcoming ({upcomingList.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPublicEventFilter("all")}
                      className={`px-4 py-2 rounded-full text-xs font-extrabold tracking-wide transition-all duration-200 ${
                        publicEventFilter === "all"
                          ? "bg-white text-neutral-950 shadow-sm"
                          : "text-neutral-600 hover:text-neutral-950"
                      }`}
                    >
                      All Events ({events.length})
                    </button>
                  </div>
                </div>

                {/* Category Pills Filter */}
                <div className="reveal flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPublicCategoryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                        publicCategoryFilter === cat
                          ? "bg-neutral-950 text-white shadow-sm"
                          : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Events Cards Grid / List */}
                <div className="space-y-4">
                  {displayedEvents.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-neutral-200 shadow-sm max-w-2xl mx-auto">
                      <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-red-100">
                        <Calendar className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-bold text-neutral-950 font-display">No Events Found</h4>
                      {publicCategoryFilter !== "All" ? (
                        <div className="mt-2 space-y-3">
                          <p className="text-xs text-neutral-500">
                            No events currently match category "{publicCategoryFilter}".
                          </p>
                          <button
                            type="button"
                            onClick={() => setPublicCategoryFilter("All")}
                            className="inline-flex items-center text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 px-4 py-2 rounded-full transition-all"
                          >
                            Clear Category Filter
                          </button>
                        </div>
                      ) : events.length > 0 && publicEventFilter === "upcoming" ? (
                        <div className="mt-2 space-y-3">
                          <p className="text-xs text-neutral-500">
                            There are currently no upcoming events on the calendar, but {events.length} community events are on file.
                          </p>
                          <button
                            type="button"
                            onClick={() => setPublicEventFilter("all")}
                            className="inline-flex items-center text-xs font-bold text-white bg-neutral-950 hover:bg-red-600 px-5 py-2.5 rounded-full shadow-sm transition-all"
                          >
                            View All Events ({events.length})
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs text-neutral-500 mt-1">Check back later or log in as admin to publish new community classes.</p>
                      )}
                    </div>
                  ) : (
                    displayedEvents.map((evt: any, idx: number) => {
                      const evtDate = parseLocalDate(evt.date);
                      const monthStr = evtDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                      const dayStr = evtDate.toLocaleDateString('en-US', { day: 'numeric' });
                      const yearStr = evtDate.getFullYear();

                      return (
                        <div
                          key={evt.id || idx}
                          id={`event-${evt.id || idx}`}
                          style={{ animationDelay: `${Math.min(idx * 45, 350)}ms` }}
                          className={`event-card-enter bg-white hover:bg-neutral-50/70 border rounded-2xl p-6 sm:p-7 transition-all duration-200 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] ${
                            highlightEventId === evt.id 
                              ? "border-red-500 ring-4 ring-red-100" 
                              : "border-neutral-200 hover:border-neutral-300"
                          }`}
                        >
                          <div className="flex items-start space-x-5 lg:col-span-8 min-w-0">
                            {/* Modern Tear-off Calendar Badge */}
                            <div className="w-16 rounded-xl overflow-hidden shadow-sm shrink-0 border border-neutral-200 text-center bg-white">
                              <div className="bg-red-600 text-white text-[10px] font-black uppercase tracking-wider py-1 leading-none">
                                {monthStr}
                              </div>
                              <div className="py-2 px-1">
                                <span className="text-2xl font-black text-neutral-950 font-display leading-none block">
                                  {dayStr}
                                </span>
                                <span className="text-[9px] text-neutral-400 font-bold block mt-0.5">
                                  {yearStr}
                                </span>
                              </div>
                            </div>

                            {/* Event Content Details */}
                            <div className="space-y-2 min-w-0">
                              <div className="flex flex-wrap gap-2 items-center">
                                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wide ${getCategoryStyle(evt.category)}`}>
                                  {evt.category || "General"}
                                </span>

                                {evt.endDate && evt.endDate !== evt.date && (
                                  <span className="bg-neutral-100 text-neutral-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-neutral-200 uppercase">
                                    Through {parseLocalDate(evt.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                  </span>
                                )}

                                <span className="text-xs text-neutral-500 flex items-center font-medium">
                                  <Clock className="w-3.5 h-3.5 mr-1 text-neutral-400 shrink-0" />
                                  <span>{evt.time || "Time TBA"}</span>
                                </span>
                              </div>

                              <h3 className="text-xl font-bold text-neutral-950 font-display leading-snug">
                                {evt.title}
                              </h3>

                              <p className="text-xs sm:text-sm text-neutral-600 max-w-3xl leading-relaxed">
                                {evt.description}
                              </p>
                              
                              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500 pt-1">
                                <span className="flex items-center font-medium">
                                  <MapPin className="w-3.5 h-3.5 mr-1 text-red-600 shrink-0" />
                                  <span>{evt.location || "Monroe, LA"}</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center space-x-2 w-full lg:w-auto shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-neutral-200/80">
                            <button 
                              onClick={() => scrollToSection("contact")}
                              className="flex-1 lg:flex-none text-center bg-neutral-950 hover:bg-red-600 text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              Register / Inquire
                            </button>
                            {adminAuthenticated && (
                              <div className="flex space-x-1 shrink-0">
                                <button 
                                  onClick={() => handleEditEventClick(evt)}
                                  title="Edit Event"
                                  className="p-2.5 bg-neutral-100 hover:bg-neutral-200 text-amber-600 rounded-xl border border-neutral-200 transition-all"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleDeleteEvent(evt.id)}
                                  title="Delete Event"
                                  className="p-2.5 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-xl border border-red-200 transition-all"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            );
          })()}

        </div>
      </section>

      {/* --- MULTIPLE GALLERIES INTERACTIVE SECTION --- */}
      <section id="gallery" className="py-24 bg-gradient-to-b from-neutral-50/70 via-neutral-100/50 to-neutral-50/70 border-t border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-red-600 font-extrabold text-xs uppercase tracking-wider bg-red-50 border border-red-200/60 px-3.5 py-1.5 rounded-full">
              <Camera className="w-3.5 h-3.5" />
              Community Archives & Portfolios
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight font-display">
              Our Shared Journey In Pictures
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base font-normal max-w-2xl mx-auto">
              Visual proof of the real-world classes, nutritional wellness clinics, and leadership ceremonies organized across Northeast Louisiana.
            </p>
          </div>

          {/* Gallery Switcher / Filter Tabs conforming to Modern Corporate Pill Design */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button 
              onClick={() => setSelectedGalleryId("all")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                selectedGalleryId === "all" 
                  ? "bg-neutral-950 text-white border-neutral-950 shadow-md" 
                  : "bg-white text-neutral-700 hover:bg-neutral-50 border-neutral-200 shadow-sm"
              }`}
            >
              All Galleries ({galleries.length})
            </button>
            {galleries.map((gal) => (
              <button
                key={gal.id}
                onClick={() => setSelectedGalleryId(gal.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center space-x-2 border ${
                  selectedGalleryId === gal.id 
                    ? "bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20" 
                    : "bg-white text-neutral-700 hover:bg-neutral-50 border-neutral-200 shadow-sm"
                }`}
              >
                <span>{gal.title}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${selectedGalleryId === gal.id ? 'bg-red-800 text-white' : 'bg-neutral-100 text-neutral-600'}`}>
                  {gal.images?.length || 0}
                </span>
              </button>
            ))}
          </div>

          {/* Rendered Galleries */}
          <div className="space-y-12">
            {galleries
              .filter(gal => selectedGalleryId === "all" || selectedGalleryId === gal.id)
              .map((gal) => (
                <div key={gal.id} className="bg-white rounded-3xl p-7 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-neutral-200/90 space-y-6 animate-fadeIn">
                  
                  {/* Gallery Info Header */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-5 border-b border-neutral-100">
                    <div>
                      <h3 className="text-2xl font-bold text-neutral-950 font-display flex items-center">
                        <Layers className="w-5 h-5 mr-2.5 text-red-600 shrink-0" />
                        <span>{gal.title}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-2xl">{gal.description}</p>
                    </div>
                    {adminAuthenticated && (
                      <button 
                        onClick={() => handleDeleteGallery(gal.id)}
                        className="self-start sm:self-center bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-1.5 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Gallery</span>
                      </button>
                    )}
                  </div>

                  {/* Image Grid with modern interaction */}
                  {(!gal.images || gal.images.length === 0) ? (
                    <div className="text-center py-12 bg-neutral-50/70 rounded-2xl border-2 border-dashed border-neutral-200">
                      <Camera className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
                      <p className="text-xs font-semibold text-neutral-600">No photographs in this collection yet.</p>
                      {adminAuthenticated && (
                        <p className="text-[11px] text-red-600 mt-1 font-medium">Use the Content Customizer below to add photos.</p>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                      {gal.images.map((img, imgIdx: number) => (
                        <div
                          key={img.id}
                          className="gallery-img-enter relative group rounded-2xl overflow-hidden bg-neutral-100 aspect-square shadow-sm border border-neutral-200/80 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                          style={{ animationDelay: `${Math.min(imgIdx * 60, 400)}ms` }}
                          onClick={() => setLightboxImage({ url: img.url, title: img.title })}
                        >
                          <img 
                            src={img.url} 
                            alt={img.title}
                            className="w-full h-full object-cover group-hover:scale-108 transition-all duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end text-white">
                            <span className="text-xs font-bold truncate drop-shadow">{img.title}</span>
                            <span className="text-[10px] text-red-400 font-semibold flex items-center gap-1 mt-0.5">
                              <Eye className="w-3 h-3" /> Click to enlarge
                            </span>
                          </div>
                          {adminAuthenticated && (
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteImageFromGallery(gal.id, img.id);
                              }}
                              title="Delete Photo"
                              className="absolute top-2.5 right-2.5 bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100 z-10"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              ))}
          </div>

        </div>
      </section>

      {/* --- CONTACT & HOURS SECTION --- */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Info Column */}
            <div className="reveal-left lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="text-red-600 font-extrabold text-sm uppercase tracking-wider block">Get In Touch</span>
                <h3 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">HAMPCO Head Office</h3>
                <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">
                  We look forward to collaborating with you. If you are a parent seeking tutoring, a high school senior picking up scholarship guidelines, or a regional organization seeking coordination:
                </p>
              </div>

              <div className="space-y-4">
                
                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-neutral-950 text-sm">Official Office Hours</h4>
                    <p className="text-xs text-neutral-500 mt-0.5">{siteContent.officeHours}</p>
                    <p className="text-[11px] text-red-600 font-bold uppercase tracking-wider mt-0.5">{siteContent.officeDays}</p>
                  </div>
                </div>

                {/* Physical Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-neutral-950 text-sm">Our Physical HQ Address</h4>
                    <p className="text-xs text-neutral-500 mt-0.5">{siteContent.hqAddressLine1}</p>
                    <p className="text-xs text-neutral-500">{siteContent.hqAddressLine2}</p>
                  </div>
                </div>

                {/* Mailing Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-neutral-950 text-sm">Mailing Address</h4>
                    <p className="text-xs text-neutral-500 mt-0.5">{siteContent.mailingAddressLine1}</p>
                    <p className="text-xs text-neutral-500">{siteContent.mailingAddressLine2}</p>
                  </div>
                </div>

                {/* Phone Contact */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-neutral-950 text-sm">Phone Assistance</h4>
                    <p className="text-xs text-neutral-700 font-extrabold mt-0.5">{siteContent.phoneMain}</p>
                    <p className="text-xs text-neutral-500">{siteContent.phoneAlt}</p>
                  </div>
                </div>

                {/* Email Contact */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-neutral-950 text-sm">Direct Email</h4>
                    <a
                      href={`mailto:${siteContent.contactEmail || 'carrie.simon.hampco@gmail.com'}`}
                      className="text-xs text-red-600 font-extrabold mt-0.5 hover:underline block"
                    >
                      {siteContent.contactEmail || 'carrie.simon.hampco@gmail.com'}
                    </a>
                    <p className="text-xs text-neutral-500">All website inquiries routed to Carrie Simon</p>
                  </div>
                </div>

              </div>

              {/* Decorative map representation */}
              <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
                <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest">Northeast Louisiana Region</span>
                <p className="text-xs text-neutral-700 font-medium">Located conveniently near downtown Monroe, LA in District 17 / Ouachita Parish.</p>
              </div>

            </div>

            {/* Form Column */}
            <div className="reveal-right lg:col-span-7 bg-neutral-50 p-6 sm:p-8 rounded-2xl border border-neutral-200">
              <h4 className="text-xl font-bold text-neutral-950 mb-2">Send HAMPCO An Email Inquiry</h4>
              <p className="text-xs text-neutral-500 mb-6">Inquiries are sent directly to Carrie Simon at <strong className="text-neutral-700">carrie.simon.hampco@gmail.com</strong>.</p>
              
              {contactSuccess ? (
                <div className="bg-red-50 text-red-900 p-6 rounded-xl border border-red-200 flex items-start space-x-3 animate-fadeIn">
                  <Check className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Inquiry Dispatched!</h5>
                    <p className="text-xs text-red-800 mt-1">
                      Thank you for reaching out! Your message has been delivered to <strong>carrie.simon.hampco@gmail.com</strong> and archived. We will review and reply during working hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-neutral-700 font-bold mb-1">Your Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 rounded border border-neutral-300 bg-white focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-700 font-bold mb-1">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="johndoe@example.com"
                        className="w-full px-3.5 py-2.5 rounded border border-neutral-300 bg-white focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">Telephone Number</label>
                    <input 
                      type="tel" 
                      value={contactForm.phone}
                      onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="(318) 555-0199"
                      className="w-full px-3.5 py-2.5 rounded border border-neutral-300 bg-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">How can HAMPCO assist you?</label>
                    <textarea 
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Type details here: pickup a scholarship kit, register a student for cooking class, sponsorship questions, etc."
                      className="w-full px-3.5 py-2.5 rounded border border-neutral-300 bg-white focus:outline-none focus:border-red-600"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 rounded transition-all text-xs uppercase tracking-widest shadow-md"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* --- ADMIN PANEL CONTROLLER SECTION (only rendered when isAdminMode=true via #admin URL) --- */}
      {isAdminMode &&
      <section id="admin-panel" className="py-20 bg-neutral-900 text-neutral-100 border-t-8 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-800 pb-8 mb-10 gap-4">
            <div>
              <span className="text-red-500 font-bold text-xs uppercase tracking-widest flex items-center">
                <Sliders className="w-4 h-4 mr-1.5" />
                Live Hampco Website Content Management System
              </span>
              <h3 className="text-3xl font-black text-white tracking-tight mt-1">
                Admin Customizer Panel
              </h3>
            </div>
            
            {adminAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-neutral-400 font-medium">MySQL:</span>
                  <span className="text-emerald-400 font-mono font-bold">hampcoinc_carrie</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 px-4 py-2 rounded text-xs font-bold flex items-center space-x-1.5 transition-all"
                >
                  <LogOut className="w-4 h-4 text-red-500" />
                  <span>Exit Admin Customizer</span>
                </button>
              </div>
            ) : (
              <span className="bg-neutral-950 text-neutral-400 text-xs px-3 py-1 rounded border border-neutral-800">
                Secure Live Edits Mode
              </span>
            )}
          </div>

          {!adminAuthenticated ? (
            /* Admin Password screen styled with official brand colors */
            <div className="max-w-md mx-auto bg-neutral-950 p-6 sm:p-8 rounded-2xl border border-neutral-800 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Lock className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white">Unlock Admin System Customizer</h4>
                <p className="text-xs text-neutral-400">Manage galleries, add/edit community programs, and update alert popups live.</p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1.5">Administrative Password</label>
                  <input 
                    type="password" 
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-3.5 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500 text-center text-sm font-semibold tracking-widest"
                  />
                </div>

                {adminError && (
                  <p className="text-red-400 text-center font-bold">{adminError}</p>
                )}

                <button 
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded text-xs uppercase tracking-wider transition-all"
                >
                  Enter Live Admin Portal
                </button>
              </form>
            </div>
          ) : (
            /* AUTHENTICATED ADMIN DASHBOARD */
            <div className="space-y-8 text-xs sm:text-sm">
              
              {/* Organized Top Dashboard Bar */}
              <div className="bg-neutral-950 p-4 sm:p-5 rounded-2xl border border-neutral-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <h4 className="text-base font-black text-white tracking-wide">CMS Control Center</h4>
                      <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        Admin Live
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-0.5">Manage live website content, community events, galleries, and database settings.</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    {saveStatus ? (
                      <span className="text-xs text-amber-400 font-semibold bg-neutral-900 border border-amber-500/40 px-3 py-1.5 rounded-lg flex items-center space-x-1.5 animate-pulse">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
                        <span>{saveStatus}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-950/40 border border-emerald-800/50 px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>MySQL Synced</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Primary CMS Tabs */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-900">
                  {[
                    { id: "events", label: "Events Calendar", icon: Calendar, badge: `${events.length}` },
                    { id: "galleries", label: "Photo Galleries", icon: Camera, badge: `${galleries.length}` },
                    { id: "content", label: "Site Content", icon: Edit },
                    { id: "popup", label: "Alert Popup", icon: Sparkles, badge: popup.enabled ? "Active" : "Off", badgeColor: popup.enabled ? "bg-red-600 text-white" : "bg-neutral-800 text-neutral-400" },
                    { id: "contacts", label: "Inquiries", icon: Mail, badge: contactsList.length > 0 ? `${contactsList.length}` : undefined }
                  ].map((t) => {
                    const Icon = t.icon;
                    const isActive = adminTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setAdminTab(t.id);
                          if (t.id === "contacts") loadContacts();
                        }}
                        className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                          isActive
                            ? "bg-red-600 text-white border-red-500 shadow-lg shadow-red-600/20"
                            : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:text-white hover:border-neutral-700 hover:bg-neutral-850"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{t.label}</span>
                        {t.badge && (
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${
                            isActive ? "bg-black/30 text-white" : t.badgeColor || "bg-neutral-800 text-neutral-300"
                          }`}>
                            {t.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ============================================================== */}
              {/* TAB 1: EVENTS MANAGER                                         */}
              {/* ============================================================== */}
              {adminTab === "events" && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Action & Filter Bar */}
                  <div className="bg-neutral-950 p-4 sm:p-5 rounded-2xl border border-neutral-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="text-base font-bold text-white flex items-center">
                          <Calendar className="w-5 h-5 mr-2 text-red-500" />
                          Community Events & Classes ({events.length})
                        </h4>
                        <p className="text-xs text-neutral-400 mt-0.5">Manage schedules, education workshops, and graduation ceremonies.</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (isEventFormOpen && !editingEventId) {
                            setIsEventFormOpen(false);
                          } else {
                            setEditingEventId(null);
                            setNewEvent({ title: "", date: "", endDate: "", time: "", location: "", description: "", category: "General" });
                            setIsEventFormOpen(true);
                          }
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-red-600/20"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{isEventFormOpen && !editingEventId ? "Close Event Form" : "+ Create New Event"}</span>
                      </button>
                    </div>

                    {/* Search and Category Filter */}
                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-neutral-900">
                      <div className="relative flex-1 min-w-[200px]">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-neutral-400" />
                        <input
                          type="text"
                          value={eventSearchQuery}
                          onChange={(e) => setEventSearchQuery(e.target.value)}
                          placeholder="Search events by title, description, or location..."
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                        />
                      </div>

                      <div className="flex items-center space-x-1 overflow-x-auto pb-1 max-w-full">
                        {["All", "Education & Skills", "Health & Nutrition", "Arts & Culture", "Scholarship", "General"].map(cat => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setEventCategoryFilter(cat)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                              eventCategoryFilter === cat
                                ? "bg-red-600 text-white"
                                : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Add / Edit Event Collapsible Form */}
                  {isEventFormOpen && (
                    <div id="edit-event-form" className="bg-neutral-950 p-6 rounded-2xl border-2 border-red-500/40 space-y-5 animate-scaleIn shadow-2xl">
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                        <div>
                          <h4 className="text-base font-bold text-white flex items-center">
                            {editingEventId ? <Edit className="w-5 h-5 mr-2 text-amber-400" /> : <Plus className="w-5 h-5 mr-2 text-red-500" />}
                            {editingEventId ? "Edit Event Details" : "Create & Publish New Event"}
                          </h4>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            {editingEventId ? "Modify this event and click Save Changes." : "Fill details below to add this event to the community calendar."}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsEventFormOpen(false);
                            setEditingEventId(null);
                          }}
                          className="p-1.5 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <form onSubmit={handleSaveEvent} className="space-y-4 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="sm:col-span-2">
                            <label className="block text-neutral-300 font-bold mb-1">Event Name / Title *</label>
                            <input
                              type="text"
                              required
                              value={newEvent.title}
                              onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                              placeholder="e.g. Financial Literacy â€“ Week 1"
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500 font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Category *</label>
                            <select
                              value={newEvent.category}
                              onChange={(e) => setNewEvent(prev => ({ ...prev, category: e.target.value }))}
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500 font-medium"
                            >
                              <option value="General">General</option>
                              <option value="Education & Skills">Education & Skills</option>
                              <option value="Health & Nutrition">Health & Nutrition</option>
                              <option value="Arts & Culture">Arts & Culture</option>
                              <option value="Scholarship">Scholarship</option>
                              <option value="Leadership">Leadership</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Start Date *</label>
                            <input
                              type="date"
                              required
                              value={newEvent.date}
                              onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">End Date (Optional)</label>
                            <input
                              type="date"
                              value={newEvent.endDate || ""}
                              onChange={(e) => setNewEvent(prev => ({ ...prev, endDate: e.target.value }))}
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Time Range</label>
                            <input
                              type="text"
                              value={newEvent.time}
                              onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                              placeholder="e.g. 5:30 PM - 7:00 PM"
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Location Address</label>
                            <input
                              type="text"
                              value={newEvent.location}
                              onChange={(e) => setNewEvent(prev => ({ ...prev, location: e.target.value }))}
                              placeholder="1116 Jackson Street, Monroe, LA"
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Full Description & Guest Speakers *</label>
                          <textarea
                            rows={3}
                            required
                            value={newEvent.description}
                            onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                            placeholder="Detail what attendees will learn, guest speaker names, requirements, and RSVP details."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white focus:outline-none focus:border-red-500"
                          ></textarea>
                        </div>

                        <div className="flex justify-end items-center space-x-3 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsEventFormOpen(false);
                              setEditingEventId(null);
                            }}
                            className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 px-5 py-2.5 rounded-xl font-bold border border-neutral-800"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-xl uppercase tracking-wider shadow-lg shadow-red-600/30"
                          >
                            {editingEventId ? "Save Event Changes" : "Publish to Calendar Feed"}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Filtered Events List */}
                  <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
                    <div className="flex items-center justify-between text-xs text-neutral-400">
                      <span>Showing {filteredEvents.length} of {events.length} events</span>
                      {eventSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setEventSearchQuery("")}
                          className="text-red-400 hover:underline"
                        >
                          Clear search
                        </button>
                      )}
                    </div>

                    {filteredEvents.length === 0 ? (
                      <div className="text-center py-12 text-neutral-500 text-xs bg-neutral-900/50 rounded-2xl border border-neutral-900">
                        No events found matching your search. Try another query or create a new event.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredEvents.map((evt: any) => {
                          const eventDate = parseLocalDate(evt.date);
                          const monthStr = eventDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                          const dayStr = eventDate.getDate();

                          return (
                            <div key={evt.id} className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all">
                              
                              <div className="flex items-start space-x-4 min-w-0">
                                {/* Visual Date Box */}
                                <div className="w-12 h-14 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col items-center justify-center shrink-0">
                                  <span className="text-[10px] font-black text-red-500 leading-none">{monthStr}</span>
                                  <span className="text-base font-black text-white leading-none mt-1">{dayStr}</span>
                                </div>

                                <div className="min-w-0 space-y-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h5 className="text-white text-sm font-bold truncate">{evt.title}</h5>
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                                      evt.category === 'Education & Skills' ? 'bg-neutral-950 text-white border border-neutral-700' :
                                      evt.category === 'Health & Nutrition' ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700/50' :
                                      evt.category === 'Scholarship' ? 'bg-red-900/50 text-red-300 border border-red-700/50' :
                                      evt.category === 'Arts & Culture' ? 'bg-red-950/60 text-red-200 border border-red-800/50' :
                                      'bg-neutral-800 text-neutral-300 border border-neutral-700'
                                    }`}>
                                      {evt.category}
                                    </span>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-neutral-400 text-xs">
                                    {evt.time && (
                                      <span className="flex items-center">
                                        <Clock className="w-3.5 h-3.5 mr-1 text-neutral-500" />
                                        {evt.time}
                                      </span>
                                    )}
                                    {evt.location && (
                                      <span className="flex items-center truncate">
                                        <MapPin className="w-3.5 h-3.5 mr-1 text-neutral-500 shrink-0" />
                                        <span className="truncate">{evt.location}</span>
                                      </span>
                                    )}
                                  </div>

                                  {evt.description && (
                                    <p className="text-xs text-neutral-400 line-clamp-2 pt-1">{evt.description}</p>
                                  )}
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex items-center space-x-2 shrink-0 self-end md:self-center pt-2 md:pt-0 border-t md:border-t-0 border-neutral-800">
                                <button
                                  type="button"
                                  onClick={() => handleDuplicateEvent(evt)}
                                  className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white rounded-lg border border-neutral-700 transition-all"
                                  title="Duplicate Event"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleEditEventClick(evt)}
                                  className="p-2 bg-neutral-800 hover:bg-neutral-700 text-amber-400 rounded-lg border border-neutral-700 transition-all"
                                  title="Edit Event"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteEvent(evt.id)}
                                  className="p-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg transition-all"
                                  title="Delete Event"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ============================================================== */}
              {/* TAB 4: ALERT POPUP WITH REAL-TIME LIVE PREVIEW                 */}
              {/* ============================================================== */}
              {adminTab === "popup" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Controls Column */}
                    <div className="lg:col-span-6 bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-5">
                      <div>
                        <h4 className="text-base font-bold text-white flex items-center">
                          <Sparkles className="w-5 h-5 mr-2 text-red-500" />
                          Alert Popup Announcement Controls
                        </h4>
                        <p className="text-xs text-neutral-400 mt-0.5">Control the urgent dialog banner shown to website visitors.</p>
                      </div>

                      {/* Enable Switch Toggle */}
                      <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 flex items-center justify-between">
                        <div>
                          <p className="text-white font-bold text-xs">Display Alert Popup to Visitors</p>
                          <p className="text-neutral-400 text-[11px] mt-0.5">When ON, visitors will see the announcement modal upon opening the site.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={popup.enabled}
                            onChange={(e) => updatePopupConfig('enabled', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                        </label>
                      </div>

                      {/* Color Theme Selector */}
                      <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-2">
                        <label className="block text-neutral-300 font-bold text-xs">Modal Color Palette</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: "red", label: "Crimson Red", bg: "bg-red-600" },
                            { id: "black", label: "Jet Black", bg: "bg-black" },
                            { id: "charcoal", label: "Charcoal", bg: "bg-neutral-800" }
                          ].map(color => (
                            <button
                              key={color.id}
                              type="button"
                              onClick={() => updatePopupConfig('bgColor', color.id)}
                              className={`p-2 rounded-xl text-center border transition-all ${
                                popup.bgColor === color.id
                                  ? "border-red-500 ring-2 ring-red-500/30 bg-neutral-800 text-white"
                                  : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white"
                              }`}
                            >
                              <div className={`w-4 h-4 rounded-full ${color.bg} mx-auto mb-1 border border-white/20`} />
                              <span className="text-[10px] font-bold block truncate">{color.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Text inputs */}
                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Banner Title</label>
                          <input
                            type="text"
                            value={popup.title}
                            onChange={(e) => updatePopupConfig('title', e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-bold text-xs focus:outline-none focus:border-red-500"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Action Button Text</label>
                            <input
                              type="text"
                              value={popup.buttonText}
                              onChange={(e) => updatePopupConfig('buttonText', e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Button Link Target</label>
                            <input
                              type="text"
                              value={popup.buttonLink}
                              onChange={(e) => updatePopupConfig('buttonLink', e.target.value)}
                              placeholder="#scholarships"
                              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 font-mono"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Announcement Message Body</label>
                          <textarea
                            rows={4}
                            value={popup.message}
                            onChange={(e) => updatePopupConfig('message', e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 leading-relaxed"
                          ></textarea>
                        </div>
                      </div>

                    </div>

                    {/* Real-time Interactive Live Preview */}
                    <div className="lg:col-span-6 bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4 flex flex-col">
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-900">
                        <div className="flex items-center space-x-2">
                          <Eye className="w-4 h-4 text-emerald-400" />
                          <h4 className="text-sm font-bold text-white">Live Visitor Modal Preview</h4>
                        </div>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                          popup.enabled ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-neutral-800 text-neutral-400"
                        }`}>
                          {popup.enabled ? "Modal Enabled" : "Modal Hidden"}
                        </span>
                      </div>

                      <div className="flex-1 flex items-center justify-center bg-neutral-900/60 rounded-xl p-4 border border-neutral-900">
                        {(() => {
                          const previewColors = getPopupColorClasses(popup.bgColor);
                          return (
                            <div className="bg-white rounded-2xl overflow-hidden max-w-sm w-full shadow-2xl border border-neutral-200 transform scale-95 transition-all">
                              {/* Modal Top Bar */}
                              <div className={`${previewColors.bg} p-4 text-white flex justify-between items-center`}>
                                <div className="flex items-center space-x-2">
                                  <Sparkles className="w-4 h-4 text-yellow-300 shrink-0" />
                                  <span className="text-[10px] font-black uppercase tracking-wider">HAMPCO Announcement</span>
                                </div>
                                <div className="p-1 rounded-full bg-white/20 text-white/80">
                                  <X className="w-3.5 h-3.5" />
                                </div>
                              </div>

                              {/* Modal Body */}
                              <div className="p-5 text-neutral-900 space-y-3">
                                <h4 className="text-sm font-black text-neutral-950 leading-snug">
                                  {popup.title || "Announcement Title"}
                                </h4>
                                <p className="text-xs text-neutral-600 leading-relaxed">
                                  {popup.message || "Announcement body text will appear here."}
                                </p>
                                <div className="pt-2">
                                  <div className={`w-full py-2.5 px-4 rounded-xl text-center text-xs font-bold shadow-md cursor-default ${previewColors.btn}`}>
                                    {popup.buttonText || "Learn More"}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* ============================================================== */}
              {/* TAB 2: GALLERIES MANAGER                                      */}
              {/* ============================================================== */}
              {adminTab === "galleries" && (
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Gallery Folder Selector Strip */}
                  <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="text-base font-bold text-white flex items-center">
                          <Camera className="w-5 h-5 mr-2 text-red-500" />
                          Photo Galleries & Albums
                        </h4>
                        <p className="text-xs text-neutral-400 mt-0.5">Select a gallery to view and manage photos, or create a brand new album.</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setIsNewGalleryModalOpen(!isNewGalleryModalOpen)}
                          className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md"
                        >
                          <Plus className="w-4 h-4" />
                          <span>{isNewGalleryModalOpen ? "Close Album Form" : "New Album Folder"}</span>
                        </button>
                      </div>
                    </div>

                    {/* New Gallery Form (Collapsible) */}
                    {isNewGalleryModalOpen && (
                      <div className="bg-neutral-900 p-5 rounded-xl border border-red-500/30 space-y-4 animate-scaleIn mt-4">
                        <h5 className="text-sm font-bold text-white flex items-center">
                          <Plus className="w-4 h-4 mr-1 text-red-400" />
                          Create New Gallery Folder
                        </h5>
                        <form onSubmit={handleCreateGallery} className="space-y-3 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-neutral-300 font-bold mb-1">Gallery Title *</label>
                              <input
                                type="text"
                                required
                                value={newGallery.title}
                                onChange={e => setNewGallery(prev => ({ ...prev, title: e.target.value }))}
                                placeholder="e.g. 2026 Walk for Autism"
                                className="w-full px-3 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:border-red-500"
                              />
                            </div>
                            <div>
                              <label className="block text-neutral-300 font-bold mb-1">Description *</label>
                              <input
                                type="text"
                                required
                                value={newGallery.description}
                                onChange={e => setNewGallery(prev => ({ ...prev, description: e.target.value }))}
                                placeholder="Summary of this community album..."
                                className="w-full px-3 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:border-red-500"
                              />
                            </div>
                            <div>
                              <label className="block text-neutral-300 font-bold mb-1">Cover Image (Optional)</label>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={async e => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  const url = await handleFileUpload(file);
                                  if (url) setNewGallery(prev => ({ ...prev, coverImage: url }));
                                }}
                                className="w-full px-2 py-1.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white text-xs file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-bold file:bg-red-600 file:text-white cursor-pointer"
                              />
                              {newGallery.coverImage && (
                                <p className="text-emerald-400 text-[10px] mt-1">âœ“ Cover image attached</p>
                              )}
                            </div>
                          </div>
                          <div className="flex justify-end space-x-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setIsNewGalleryModalOpen(false)}
                              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg font-bold"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow"
                            >
                              Create Folder
                            </button>
                          </div>
                        </form>
                      </div>
                    )}

                    {/* Album Selection Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      {galleries.map(gal => {
                        const isSelected = (currentAdminGallery?.id === gal.id);
                        return (
                          <button
                            key={gal.id}
                            type="button"
                            onClick={() => {
                              setSelectedAdminGalleryId(gal.id);
                              setActiveAdminGalleryId(gal.id);
                            }}
                            className={`p-3 rounded-xl border text-left transition-all flex items-center space-x-3 ${
                              isSelected
                                ? "bg-red-600/15 border-red-500 ring-2 ring-red-500/20"
                                : "bg-neutral-900 border-neutral-800 hover:border-neutral-700"
                            }`}
                          >
                            <img
                              src={gal.coverImage || "https://hampcoinc.org/assets/images/mbr-1-1145x763.jpeg"}
                              alt={gal.title}
                              className="w-12 h-12 rounded-lg object-cover border border-neutral-800 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <h5 className="text-white text-xs font-bold truncate">{gal.title}</h5>
                              <p className="text-neutral-400 text-[11px] mt-0.5">{gal.images?.length || 0} Photos</p>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 text-red-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Gallery Workspace */}
                  {currentAdminGallery && (
                    <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-900">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-red-500 font-black text-xs uppercase tracking-wider">Active Album</span>
                            <span className="text-neutral-600">Â·</span>
                            <span className="text-neutral-400 text-xs">{currentAdminGallery.images?.length || 0} photos uploaded</span>
                          </div>
                          <h4 className="text-lg font-bold text-white mt-0.5">{currentAdminGallery.title}</h4>
                          <p className="text-xs text-neutral-400 mt-0.5">{currentAdminGallery.description}</p>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setIsAddingPhoto(!isAddingPhoto)}
                            className="bg-neutral-900 hover:bg-neutral-800 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center space-x-1.5 border border-neutral-700 transition-all"
                          >
                            <Upload className="w-3.5 h-3.5 text-red-400" />
                            <span>{isAddingPhoto ? "Close Photo Upload" : "+ Add Photos to Album"}</span>
                          </button>
                          {galleries.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleDeleteGallery(currentAdminGallery.id)}
                              className="bg-neutral-900 hover:bg-red-650 text-neutral-400 hover:text-white font-bold p-2 rounded-xl text-xs border border-neutral-800 transition-all"
                              title="Delete Gallery Folder"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Photo Upload Box (Toggled) */}
                      {isAddingPhoto && (
                        <div className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 space-y-3 animate-scaleIn">
                          <h5 className="text-xs font-bold text-white uppercase tracking-wider flex items-center">
                            <Upload className="w-3.5 h-3.5 mr-1.5 text-red-500" />
                            Upload Photo to "{currentAdminGallery.title}"
                          </h5>
                          <form
                            onSubmit={(e) => {
                              setActiveAdminGalleryId(currentAdminGallery.id);
                              handleAddImageToGallery(e);
                              setIsAddingPhoto(false);
                            }}
                            className="space-y-3 text-xs"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-neutral-300 font-bold mb-1">Choose Photo *</label>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={async e => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    const url = await handleFileUpload(file);
                                    if (url) setNewImage(prev => ({ ...prev, url }));
                                  }}
                                  className="w-full px-2.5 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white text-xs file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-bold file:bg-red-600 file:text-white cursor-pointer"
                                />
                                {uploadingImage && <p className="text-amber-400 text-[10px] mt-1">Uploading image to server...</p>}
                                {newImage.url && !uploadingImage && <p className="text-emerald-400 text-[10px] mt-1">âœ“ Ready to attach</p>}
                              </div>
                              <div>
                                <label className="block text-neutral-300 font-bold mb-1">Caption / Description *</label>
                                <input
                                  type="text"
                                  required
                                  value={newImage.title}
                                  onChange={e => setNewImage(prev => ({ ...prev, title: e.target.value }))}
                                  placeholder="e.g. Students receiving honors certificates"
                                  className="w-full px-3 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:border-red-500"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end space-x-2">
                              <button
                                type="button"
                                onClick={() => setIsAddingPhoto(false)}
                                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg font-bold"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                disabled={!newImage.url || !newImage.title}
                                className="px-5 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold rounded-lg"
                              >
                                Publish Photo
                              </button>
                            </div>
                          </form>
                        </div>
                      )}

                      {/* Photo Grid */}
                      {(!currentAdminGallery.images || currentAdminGallery.images.length === 0) ? (
                        <div className="text-center py-12 text-neutral-500 text-xs bg-neutral-900/40 rounded-xl border border-neutral-900 space-y-2">
                          <Camera className="w-8 h-8 mx-auto text-neutral-600" />
                          <p>No photos in this album yet.</p>
                          <button
                            type="button"
                            onClick={() => setIsAddingPhoto(true)}
                            className="text-red-500 font-bold hover:underline"
                          >
                            + Click here to upload the first photo
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                          {currentAdminGallery.images.map(img => (
                            <div key={img.id} className="group relative bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden space-y-2 pb-2">
                              {editingImage && editingImage.imageId === img.id ? (
                                /* Inline Edit Form */
                                <div className="p-3 space-y-2 bg-neutral-950">
                                  <img src={editingImage.url} alt="Preview" className="w-full h-24 object-cover rounded-lg" />
                                  <input
                                    type="text"
                                    value={editingImage.title}
                                    onChange={e => setEditingImage(prev => prev ? { ...prev, title: e.target.value } : prev)}
                                    className="w-full px-2 py-1 rounded bg-neutral-800 border border-neutral-700 text-white text-xs"
                                  />
                                  <div className="flex justify-end space-x-1">
                                    <button
                                      type="button"
                                      onClick={() => setEditingImage(null)}
                                      className="px-2 py-1 bg-neutral-800 text-neutral-300 rounded text-[10px]"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      onClick={handleSaveImageEdit}
                                      className="px-2.5 py-1 bg-red-600 text-white rounded text-[10px] font-bold"
                                    >
                                      Save
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                /* Photo Card */
                                <>
                                  <div className="aspect-video relative overflow-hidden bg-neutral-950">
                                    <img
                                      src={img.url}
                                      alt={img.title}
                                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                                    />
                                    <div className="absolute top-2 right-2 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-sm p-1 rounded-lg">
                                      <button
                                        type="button"
                                        onClick={() => setEditingImage({ galleryId: currentAdminGallery.id, imageId: img.id, title: img.title, url: img.url })}
                                        className="p-1 text-amber-400 hover:text-white rounded"
                                        title="Edit Caption"
                                      >
                                        <Edit className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteImageFromGallery(currentAdminGallery.id, img.id)}
                                        className="p-1 text-red-400 hover:text-white rounded"
                                        title="Delete Photo"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                  <p className="px-2 text-[11px] font-semibold text-neutral-300 line-clamp-2 leading-tight" title={img.title}>
                                    {img.title}
                                  </p>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reset to defaults helper */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-neutral-900 text-xs">
                        <div className="text-neutral-400 text-[11px]">
                          Need to restore default photos? You can reset to the official HAMPCO community archive.
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm("Replace all current galleries with official default HAMPCO photos?")) {
                              setGalleries(DEFAULT_GALLERIES);
                            }
                          }}
                          className="text-neutral-400 hover:text-white text-xs underline"
                        >
                          Reset to Official Photos
                        </button>
                      </div>

                    </div>
                  )}
                </div>
              )}

              {/* ============================================================== */}
              {/* TAB 3: SITE CONTENT CUSTOMIZER                                */}
              {/* ============================================================== */}
              {adminTab === "content" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-6">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center">
                        <Edit className="w-5 h-5 mr-2 text-red-500" />
                        Website Content Customizer
                      </h4>
                      <p className="text-xs text-neutral-400 mt-0.5">Edit homepage headings, descriptions, and office information with live MySQL sync.</p>
                    </div>

                    {/* Sub-Navigation Pills */}
                    <div className="flex flex-wrap gap-2 pb-4 border-b border-neutral-900">
                      {[
                        { id: "hero", label: "Hero Banner" },
                        { id: "about", label: "About HAMPCO" },
                        { id: "scholarship", label: "Scholarships" },
                        { id: "contact", label: "Office & Contact Hours" }
                      ].map(sub => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setContentSubTab(sub.id as any)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                            contentSubTab === sub.id
                              ? "bg-red-600 text-white shadow-md shadow-red-600/20"
                              : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800"
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>

                    {/* Sub-tab 1: Hero */}
                    {contentSubTab === "hero" && (
                      <div className="space-y-4 animate-fadeIn">
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Hero Main Title (Use Enter for newlines)</label>
                          <textarea
                            rows={2}
                            value={siteContent.heroTitle}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, heroTitle: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-bold text-sm focus:outline-none focus:border-red-500"
                          />
                        </div>
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Hero Subtitle Paragraph</label>
                          <textarea
                            rows={3}
                            value={siteContent.heroSubtitle}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 leading-relaxed"
                          />
                        </div>
                      </div>
                    )}

                    {/* Sub-tab 2: About */}
                    {contentSubTab === "about" && (
                      <div className="space-y-4 animate-fadeIn">
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">About Section Heading</label>
                          <input
                            type="text"
                            value={siteContent.aboutTitle}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, aboutTitle: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-bold text-sm focus:outline-none focus:border-red-500"
                          />
                        </div>
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">About Description Paragraph 1</label>
                          <textarea
                            rows={3}
                            value={siteContent.aboutDesc1}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, aboutDesc1: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 leading-relaxed"
                          />
                        </div>
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">About Description Paragraph 2</label>
                          <textarea
                            rows={3}
                            value={siteContent.aboutDesc2}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, aboutDesc2: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 leading-relaxed"
                          />
                        </div>
                      </div>
                    )}

                    {/* Sub-tab 3: Scholarship */}
                    {contentSubTab === "scholarship" && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Program Title</label>
                            <input
                              type="text"
                              value={siteContent.scholarshipTitle}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, scholarshipTitle: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-bold text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">District / Subtitle Badge</label>
                            <input
                              type="text"
                              value={siteContent.scholarshipSubtitle}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, scholarshipSubtitle: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-bold text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Scholarship Overview</label>
                          <textarea
                            rows={3}
                            value={siteContent.scholarshipDesc}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, scholarshipDesc: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 leading-relaxed"
                          />
                        </div>
                        <div>
                          <label className="block text-neutral-300 font-bold mb-1">Requirements (One bullet point per line)</label>
                          <textarea
                            rows={3}
                            value={siteContent.scholarshipReqsText}
                            onChange={(e) => setSiteContent(prev => ({ ...prev, scholarshipReqsText: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 leading-relaxed font-mono"
                          />
                        </div>
                      </div>
                    )}

                    {/* Sub-tab 4: Contact & Hours */}
                    {contentSubTab === "contact" && (
                      <div className="space-y-4 animate-fadeIn">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Office Hours</label>
                            <input
                              type="text"
                              value={siteContent.officeHours}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, officeHours: e.target.value }))}
                              placeholder="10:00 AM to 2:00 PM"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Operating Days</label>
                            <input
                              type="text"
                              value={siteContent.officeDays}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, officeDays: e.target.value }))}
                              placeholder="Tuesday, Wednesday, and Thursday"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Headquarters Address Line 1</label>
                            <input
                              type="text"
                              value={siteContent.hqAddressLine1}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, hqAddressLine1: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Headquarters City, State ZIP</label>
                            <input
                              type="text"
                              value={siteContent.hqAddressLine2}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, hqAddressLine2: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Main Phone Number</label>
                            <input
                              type="text"
                              value={siteContent.phoneMain}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, phoneMain: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div>
                            <label className="block text-neutral-300 font-bold mb-1">Alternate Numbers / Contacts</label>
                            <input
                              type="text"
                              value={siteContent.phoneAlt}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, phoneAlt: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-neutral-300 font-bold mb-1">Form Destination Email Address</label>
                            <input
                              type="email"
                              value={siteContent.contactEmail || "carrie.simon.hampco@gmail.com"}
                              onChange={(e) => setSiteContent(prev => ({ ...prev, contactEmail: e.target.value }))}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white text-xs focus:outline-none focus:border-red-500 font-semibold"
                            />
                            <p className="text-[11px] text-neutral-400 mt-1">All messages submitted via the public contact form are dispatched immediately to this email address.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Reset Button */}
                    <div className="flex items-center justify-between pt-6 border-t border-neutral-900 text-xs">
                      <span className="text-neutral-400 text-[11px]">All text changes are auto-saved to MySQL in real-time.</span>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm("Reset website text to default HAMPCO content?")) {
                            setSiteContent(DEFAULT_SITE_CONTENT);
                          }
                        }}
                        className="text-neutral-400 hover:text-white underline text-xs"
                      >
                        Reset Text to Defaults
                      </button>
                    </div>

                  </div>
                </div>
              )}

              {/* Inquiries / Messages from contact form */}
              {adminTab === "contacts" && (
                <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-white flex items-center">
                        <Mail className="w-5 h-5 text-red-500 mr-2" />
                        Visitor Inquiries & Submissions ({contactsList.length})
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">
                        Form inquiries are emailed directly to <strong className="text-red-400">carrie.simon.hampco@gmail.com</strong> and archived in MySQL (<code className="text-neutral-300">hampco_contacts</code>).
                      </p>
                    </div>
                    <button
                      onClick={loadContacts}
                      className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-700 px-3 py-1.5 rounded text-xs font-bold flex items-center space-x-1.5 transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingContacts ? 'animate-spin' : ''}`} />
                      <span>Refresh Inquiries</span>
                    </button>
                  </div>

                  {contactsList.length === 0 ? (
                    <div className="text-center py-12 text-neutral-500 text-xs bg-neutral-900/40 rounded-xl border border-neutral-900">
                      {loadingContacts ? "Querying MySQL for inquiries..." : "No visitor inquiries recorded yet in MySQL."}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {contactsList.map((contact) => (
                        <div key={contact.id} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white font-bold">{contact.name}</span>
                            <span className="text-neutral-500 text-[11px]">{contact.created_at}</span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-xs text-neutral-400">
                            <span><strong className="text-neutral-300">Email:</strong> {contact.email}</span>
                            {contact.phone && <span><strong className="text-neutral-300">Phone:</strong> {contact.phone}</span>}
                          </div>
                          <p className="text-xs text-neutral-300 bg-neutral-950 p-3 rounded-lg border border-neutral-800 whitespace-pre-wrap">
                            {contact.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

        </div>
      </section>
      }

      {/* --- FOOTER --- */}
      <footer className="bg-neutral-950 text-neutral-400 text-xs sm:text-sm mt-auto border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="hampco-icon.png" 
                alt="HAMPCO heart and hands icon" 
                className="w-9 h-9 object-contain invert"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              <div>
                <span className="text-white text-base font-black tracking-wider block">HAMPCO, INC.</span>
                <span className="text-[10px] text-neutral-500 italic block">Building Stronger Communities</span>
              </div>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-sm font-light">
              Helping Assist Multi-Purpose Community Organizations. Established 1992 in Northeast Louisiana. Actively educating, mentoring, and enhancing health skills.
            </p>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="https://www.facebook.com/hampcoinc"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-[11px] text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600 bg-neutral-900 px-3 py-1.5 rounded transition-all"
              >
                <span className="font-bold">f</span>
                <span>@hampcoinc</span>
              </a>
              <a
                href="https://www.paypal.com/donate/?hosted_button_id=263KFG6V9F8HC"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-red-400 hover:text-red-300 border border-neutral-800 hover:border-red-800 bg-neutral-900 px-3 py-1.5 rounded transition-all font-bold"
              >
                Donate
              </a>
            </div>
            <p className="text-neutral-600 text-[11px]">
              &copy; 2026 HAMPCO INC. All Rights Reserved.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="text-white font-extrabold uppercase tracking-widest text-[11px] text-red-500">Quick Portal Map</h5>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              <li><button onClick={() => scrollToSection("home")} className="hover:text-white hover:underline">HAMPCO Home</button></li>
              <li><button onClick={() => scrollToSection("about")} className="hover:text-white hover:underline">About & History</button></li>
              <li><button onClick={() => scrollToSection("programs")} className="hover:text-white hover:underline">Community Initiatives</button></li>
              <li><button onClick={() => scrollToSection("events")} className="hover:text-white hover:underline">Events Calendar</button></li>
              <li><button onClick={() => scrollToSection("gallery")} className="hover:text-white hover:underline">Multiple Galleries</button></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="text-white font-extrabold uppercase tracking-widest text-[11px] text-red-500">Helpful Links</h5>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              <li><button onClick={() => scrollToSection("scholarships")} className="hover:text-white hover:underline">2026 Scholarship Guidelines</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="hover:text-white hover:underline">Pick Up Application Packets</button></li>
              <li><span className="text-neutral-600 font-medium">State Senate District 34</span></li>
              <li><span className="text-neutral-600 font-medium">House District 17 Representative</span></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-white font-extrabold uppercase tracking-widest text-[11px] text-red-500">Connect</h5>
            <a
              href="https://www.paypal.com/donate/?hosted_button_id=263KFG6V9F8HC"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center bg-red-600 hover:bg-red-700 text-white py-2 rounded font-bold uppercase tracking-wider text-[10px] flex items-center justify-center space-x-1.5 transition-all"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Donate via PayPal</span>
            </a>
            <a
              href="https://www.facebook.com/hampcoinc"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 py-2 rounded font-bold uppercase tracking-wider text-[10px] flex items-center justify-center space-x-1.5 transition-all"
            >
              <span>Follow on Facebook</span>
            </a>
          </div>

        </div>
      </footer>

      {/* --- POPUP NOTIFICATION MODAL (Redesigned with official color fallback options) --- */}
      {showPopup && popup.enabled && (() => {
        const popupColors = getPopupColorClasses(popup.bgColor);
        return (
          <div className="fixed inset-0 bg-neutral-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl border border-neutral-200 transform transition-all animate-scaleIn">
              
              {/* Header background corresponding to colors */}
              <div className={`p-6 text-white relative ${popupColors.bg}`}>
                <button 
                  onClick={() => setShowPopup(false)}
                  className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white rounded-full p-1.5 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="flex items-center space-x-2 bg-white/15 px-3 py-1 rounded text-[10px] font-black uppercase tracking-wider w-fit mb-3">
                  <AlertTriangle className="w-3.5 h-3.5 mr-1 text-white" />
                  <span>Official Announcement</span>
                </div>

                <h3 className="text-2xl font-black tracking-tight mt-1">{popup.title}</h3>
              </div>

              <div className="p-6 sm:p-8 space-y-6 text-xs sm:text-sm">
                <p className="text-neutral-600 leading-relaxed font-medium">
                  {popup.message}
                </p>

                <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-500 font-bold flex items-center uppercase tracking-wider">
                    <Calendar className="w-4 h-4 mr-1 text-red-600" />
                    Target Deadline
                  </span>
                  <span className="bg-red-50 text-red-700 font-extrabold px-3.5 py-1 rounded text-xs border border-red-200/50">
                    March 31, 2026
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  {popup.buttonLink && (
                    <a 
                      href={popup.buttonLink}
                      onClick={() => { setShowPopup(false); scrollToSection("scholarships"); }}
                      className={`flex-1 text-center font-black uppercase tracking-wider text-xs py-3.5 rounded transition-all shadow ${popupColors.btn}`}
                    >
                      {popup.buttonText}
                    </a>
                  )}
                  <button 
                    onClick={() => setShowPopup(false)}
                    className="flex-1 sm:flex-none text-neutral-500 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 font-bold uppercase tracking-wider text-xs py-3.5 rounded text-center"
                  >
                    Dismiss Announcement
                  </button>
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {/* --- ELEVATED LIGHTBOX PHOTO VIEWER --- */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-neutral-950/92 backdrop-blur-2xl z-50 flex flex-col items-center justify-center p-4 sm:p-6 animate-fadeIn"
          onClick={() => setLightboxImage(null)}
        >
          {/* Top Bar with Title and Close Button */}
          <div className="absolute top-5 inset-x-5 max-w-5xl mx-auto flex items-center justify-between z-10" onClick={(e) => e.stopPropagation()}>
            <div className="bg-neutral-950/80 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-white text-xs font-semibold flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-red-500" />
              <span>HAMPCO Community Archive</span>
            </div>
            <button 
              onClick={() => setLightboxImage(null)}
              className="bg-white/10 hover:bg-red-600 text-white p-2.5 rounded-full transition-all duration-200 shadow-lg border border-white/10"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Main Photo Frame */}
          <div 
            className="max-w-4xl w-full max-h-[78vh] flex items-center justify-center relative p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={lightboxImage.url} 
              alt={lightboxImage.title}
              className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/10"
            />
          </div>

          {/* Photo Caption Pill */}
          <div 
            className="mt-3 text-center bg-neutral-950/80 backdrop-blur-md border border-white/10 px-6 py-2.5 rounded-2xl max-w-lg mx-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-white font-bold text-sm font-display">{lightboxImage.title}</h4>
            <p className="text-[11px] text-neutral-400 mt-0.5">Click anywhere outside this photo or press Esc to close</p>
          </div>
        </div>
      )}

    </div>
  );
}