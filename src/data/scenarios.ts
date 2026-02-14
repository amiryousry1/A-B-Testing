export type Scenario = {
    id: string;
    title: string;
    description: string;
    variantA: {
        image: string; // Placeholder for now, can be a component or image URL
        label: string;
    };
    variantB: {
        image: string;
        label: string;
    };
    winner: "A" | "B";
    stats: {
        conversionDiff: string;
        metric: string;
    };
    insights: string[];
};

export const scenarios: Scenario[] = [
    {
        id: "1",
        title: "Checkout Button Color",
        description: "E-commerce checkout page. Which button color drove more purchases?",
        variantA: {
            image: "/placeholders/variant-a-1.png",
            label: "Green Button",
        },
        variantB: {
            image: "/placeholders/variant-b-1.png",
            label: "Red Button",
        },
        winner: "B",
        stats: {
            conversionDiff: "+21%",
            metric: "Sales Conversion",
        },
        insights: [
            "Red created a sense of urgency.",
            "Higher contrast with the rest of the page.",
            "Green blended too much with brand colors.",
        ],
    },
    {
        id: "2",
        title: "Pricing Page Layout",
        description: "SaaS Pricing. Monthly vs Annual toggle.",
        variantA: {
            image: "/placeholders/variant-a-2.png",
            label: "Toggle Default",
        },
        variantB: {
            image: "/placeholders/variant-b-2.png",
            label: "Buttons Selection",
        },
        winner: "A",
        stats: {
            conversionDiff: "+15%",
            metric: "Annual Plan Signups",
        },
        insights: [
            "Toggle reduced cognitive load.",
            "Users prefer simple binary choices.",
            "Buttons took too much vertical space.",
        ],
    },
];
