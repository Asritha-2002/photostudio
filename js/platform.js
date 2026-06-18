
function initPlatform() {

    let activeId = "website";

    const tabs = document.querySelectorAll(".feature-tab");

    const imageEl = document.getElementById("platformImage");
    const titleEl = document.getElementById("platformTitle");
    const descEl = document.getElementById("platformDescription");
    const highlightsEl = document.getElementById("platformHighlights");

    const featureGroups = [
        {
            id: "website",
            title: "Website & Branding",
            desc: `Establish a strong online presence with a fully customizable portfolio website designed to showcase your photography business professionally. Connect your own custom domain to strengthen brand identity and improve client trust. Organize photos and videos into beautifully categorized galleries for easy browsing and seamless user experience. Share stories, event highlights, and behind-the-scenes content through an integrated premium video blog. Customize layouts, colors, branding elements, and content to match your unique style. Ensure a flawless viewing experience across desktops, tablets, and mobile devices with a fully responsive design. Built with performance and SEO best practices, the platform helps attract more visitors, generate leads, and convert them into clients.`,
            highlights: ["Custom Domain", "Portfolio Showcase", "Video Blog", "Mobile-Ready"],
            image: "../assets/images/gallary/f1.png",
        },
        {
            id: "events",
            title: "Event Management",
            desc: `Create and manage unlimited events from a single platform without any restrictions on the number of projects. Each event receives a unique shareable link, making it easy to distribute galleries to clients, family members, and guests. Protect sensitive content with password-secured galleries and controlled access permissions. Customize every event with personalized branding, logos, colors, and cover images to match your studio identity. Organize photos, videos, and event details in a structured and professional manner. Enable seamless client access across desktop and mobile devices. Track gallery views and engagement while maintaining complete control over event visibility. This powerful event management system simplifies delivery, enhances client experience, and strengthens your brand presence.`,
            highlights: ["Unlimited Events", "Shareable Links", "Password Protected", "Event Branding"],
            image: "../assets/images/gallary/f2.png",
        },
        {
            id: "crm",
            title: "Inquiry & CRM",
            desc: `Capture inquiries efficiently through fully customizable contact and booking forms tailored to your business needs. All leads are automatically organized in a centralized dashboard with status tracking from inquiry to conversion. Monitor each lead's progress through stages such as New, Contacted, Follow-Up, Booked, or Closed. Send automated email and SMS notifications to keep clients informed at every step. Schedule reminders and follow-up tasks to ensure no potential customer is overlooked. Store client communication history in one place for easy reference. Gain valuable insights into lead sources, conversion rates, and response performance. This streamlined CRM system helps improve customer engagement, increase bookings, and manage relationships more effectively.`,
            highlights: ["Custom Forms", "Lead Dashboard", "Smart Notifications", "Follow-ups"],
            image: "../assets/images/gallary/f3.png",
        },
        {
            id: "finance",
            title: "Financial Tools",
           desc: `Manage your entire financial workflow from a single dashboard with powerful billing and accounting tools. Create professional quotations and share them instantly with clients for approval. Generate branded PDF invoices automatically and maintain a complete billing history. Track expenses related to equipment, travel, editing, and event operations with ease. Monitor revenue growth through detailed financial reports and analytics. Keep track of payment statuses, including pending, partial, and completed transactions. Automated reminders help reduce delayed payments and improve cash flow. Real-time financial insights enable better business decisions and accurate profit tracking.`,
            highlights: ["Quotations", "PDF Invoices", "Expense Tracking", "Revenue Dash"],
            image: "../assets/images/gallary/f4.png",
        },
        {
            id: "selection",
            title: "Photo Selection",
            desc: `Upload complete event galleries and allow clients to conveniently review every photo online from any device. Clients can mark images as Selected, Shortlisted, or Rejected, making the photo selection process simple and organized. Real-time updates ensure photographers instantly see client choices without manual follow-up. Each image can receive individual comments and feedback for precise editing instructions. The system eliminates confusion caused by spreadsheets, screenshots, or messaging apps. Selection progress is automatically tracked, helping teams stay updated throughout the workflow. Multiple clients can collaborate on the same gallery when required. This streamlined process saves time, improves communication, and accelerates album creation and final delivery.`,
            highlights: ["Gallery Upload", "Client Marking", "Real-Time Updates", "Comments"],
            image: "../assets/images/gallary/f5.png",
        },
        {
            id: "ai",
            title: "AI Face Recognition",
            desc: `Our AI-powered Face Recognition system makes photo delivery effortless and highly personalized. Clients can simply upload a selfie, and the system automatically scans the entire gallery to identify matching photos. All detected images are grouped into a dedicated personal gallery, eliminating the need for manual searching. Advanced facial recognition algorithms ensure fast and accurate results even in large event collections. Clients can instantly view, download, and share their photos from a secure link. The system supports thousands of images and processes them efficiently in the background. This feature significantly reduces photographer workload while improving customer satisfaction. Real-time matching updates ensure newly uploaded photos are also identified automatically.`,
            highlights: ["Face Detection", "Selfie Matching", "Auto Galleries", "Smart Sharing"],
            image: "../assets/images/gallary/f6.png",
        },
        {
            id: "watermark",
            title: "Watermark System",
desc: "Protect your photographs automatically with a powerful watermarking system that applies custom branding during uploads. Add your studio logo or text watermark with flexible positioning options across all images. Adjust watermark size, opacity, and placement to match your branding requirements. Process hundreds of photos at once with efficient bulk watermarking capabilities, saving valuable editing time. Ensure consistent brand visibility across every gallery while preventing unauthorized use of your work. The system is designed to maintain image quality while providing professional copyright protection for photographers and studios.",
            highlights: ["Auto Watermark", "Custom Logo", "Bulk Processing", "Adjustable"],
            image: "../assets/images/gallary/f7.png",
        },
        {
            id: "team",
            title: "Team Management",
            desc: "Efficiently manage your entire photography team from a centralized dashboard. Add or remove photographers, editors, and staff members with ease while assigning role-based permissions to control access levels. Allocate events to specific team members and track their assigned tasks in real time. Monitor event progress, deadlines, and work status from a single interface. Enable seamless collaboration between photographers and editors to improve workflow efficiency. Track individual performance metrics, completed projects, and productivity reports. Maintain accountability with activity logs and task updates. Streamline communication within your team and ensure every event is handled professionally. Designed to help growing studios manage large teams with complete control and transparency.",
            highlights: ["Role-Based Access", "Event Assignment", "Stats", "Team Control"],
            image: "../assets/images/gallary/f8.png",
        },
    ];

    function getFeature(id) {
        return featureGroups.find(f => f.id === id);
    }

    function render(id) {
        const feature = getFeature(id);
        if (!feature) return;

        imageEl.src = feature.image;
        imageEl.alt = feature.title;

        titleEl.textContent = feature.title;
        descEl.textContent = feature.desc;

        highlightsEl.innerHTML = "";

        feature.highlights.forEach(text => {
            const span = document.createElement("span");
            span.className = "highlight-pill";
            span.innerHTML = `<i data-lucide="check-circle"></i>${text}`;
            highlightsEl.appendChild(span);
        });

        if (window.lucide) lucide.createIcons();

        tabs.forEach(tab => {
            tab.classList.toggle("active", tab.dataset.feature === id);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            activeId = tab.dataset.feature;
            render(activeId);
        });
    });

    render(activeId);
}