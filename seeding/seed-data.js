export const coderData = [
    {
        username: "jester",
        email: "travler@gmail.com",
        password: "password1",
        role: "coder",
        verified: false
    },
    {
        username: "Nott the Brave",
        email: "nottbrave@gmail.com",
        password: "password1",
        role: "coder",
        verified: true
    },
    {
        username: "Caleb test Widowghast",
        email: "widowghast@gmail.com",
        password: "password1",
        role: "coder",
        verified: true
    }
];

export const ManagerData = [
    {
        username: "Magnus",
        email: "sons@gmail.com",
        password: "password1",
        role: "manager",
        verified: true,
    },
    {
        username: "Gillyman",
        email: "marine@gmail.com",
        password: "password1",
        role: "manager",
        verified: true
    },
    {
        username: "Abadon",
        email: "chaos@gmail.com",
        password: "password1",
        role: "manager",
        verified: false
    }
];

export const submissionData = {
    coderId: "",
    challengeId: "",
    lang: "js",
    code: "This is code for the fireball spell I love",
    passed: true,
    score: 100
};

export const challengeData = {
    managerId: "",
    score: 100,
    title: "Fire Ball Spell",
    category: "graphs",
    description: "This is a fire ball spell challenge",
    level: "hard",
    code: {
        functionName: "Fireball Spell",
        codeText: [
            {
            language: "js",
            text: "This is a fireball"
            }
        ],
        inputs: [
            {
                name: "Spell Damage",
                type: "Number"
            },
            {
                name: "mana Usage",
                type: "number"
            }
        ],
    },
    test: [
        {
            weight: 1,
            inputs: [
                {
                    name: "Test 1",
                    value: 1
                },
                {
                    name: "Test 2",
                    value: 2
                }
            ],
            output: 4
        }
    ]
}