function Footer(){

    const footerData = {
        sections: [
            {
            title: "Product",
            links: [
                { name: "Intake", href: "/intake" },
                { name: "Plan", href: "/plan" },
                { name: "Build", href: "/build" },
                { name: "Diffs", href: "/diffs" },
                { name: "Monitor", href: "/monitor" },
                { name: "Pricing", href: "/pricing" },
                { name: "Security", href: "/security" },
            ],
            },
            {
            title: "Features",
            links: [
                { name: "Asks", href: "/asks" },
                { name: "Agents", href: "/agents" },
                { name: "Customer Requests", href: "/requests" },
                { name: "Insights", href: "/insights" },
                { name: "Mobile", href: "/mobile" },
                { name: "Integrations", href: "/integrations" },
                { name: "Changelog", href: "/changelog" },
            ],
            },
            {
            title: "Company",
            links: [
                { name: "About", href: "/about" },
                { name: "Customers", href: "/customers" },
                { name: "Careers", href: "/careers" },
                { name: "Blog", href: "/blog" },
                { name: "Method", href: "/method" },
                { name: "Quality", href: "/quality" },
                { name: "Brand", href: "/brand" },
            ],
            },
            {
            title: "Resources",
            links: [
                { name: "Switch", href: "/switch" },
                { name: "Download", href: "/download" },
                { name: "Documentation", href: "/docs" },
                { name: "Developers", href: "/developers" },
                { name: "Status", href: "/status" },
                { name: "Enterprise", href: "/enterprise" },
                { name: "Startups", href: "/startups" },
            ],
            },
            {
            title: "Connect",
            links: [
                { name: "Contact us", href: "/contact" },
                { name: "Community", href: "/community" },
                { name: "X (Twitter)", href: "https://x.com" },
                { name: "GitHub", href: "https://github.com" },
                { name: "YouTube", href: "https://youtube.com" },
            ],
            },
        ],
        legal: [
            { name: "Privacy", href: "/privacy" },
            { name: "Terms", href: "/terms" },
            { name: "DPA", href: "/dpa" },
        ],
    };
    
    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between">
                {footerData.sections.map((section) => {
                    return (
                        <div>
                            <h6>{section.title}</h6>
                            <ul className="text-secondary mb-0 ps-0 mt-2">
                                {section.links.map((link) => {
                                    return (
                                        <li className="list-unstyled my-1" key={link.name}><a href={link.href} className="text-decoration-none text-secondary">{link.name}</a></li>
                                    )
                                })}
                            </ul>
                        </div>
                    )
                })}
            </div>
            <ul className="text-secondary d-flex gap-3 mb-0 ps-0 mt-3">
                <li className="list-unstyled my-1"><a href="#" className="text-decoration-none text-secondary">Privacy</a></li>
                <li className="list-unstyled my-1"><a href="#" className="text-decoration-none text-secondary">Terms</a></li>
                <li className="list-unstyled my-1"><a href="#" className="text-decoration-none text-secondary">DPA</a></li>
            </ul>
        </div>
    )
}

export default Footer;