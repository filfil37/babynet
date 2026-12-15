type Meeting = {
    id: number,
    date: Date | null,
    doctor: string,
}

type User = {
    name: string,
    meetings: Meeting []
}

export const users: User[] = [
    {name: "jane",
        meetings: [
            {id: 1,
                date: new Date(2026,11,12,13,30),
                doctor: "Jane Lee"
            },
            {id: 2,
                date: new Date(2027,0,3,9,0),
                doctor: "Bob Smith"
            }]
    },
    {name: "john",
        meetings: [
            {id: 1,
                date: new Date(2026,12,28,16,30),
                doctor: "Delilah Brown"
            }]
    },
    {name: "jack",
        meetings: []
    },
]