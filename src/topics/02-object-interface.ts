let skills: string[] = ['Bash','Counter','Healing',]


interface Character{
    name: string;
    hp: number;
    skills: string[];
    hometown?: string;
    // hometown: string | undefined; // difieren
}

const strider: Character = {
    name: 'Strider',
    hp: 100,
    skills: ['Bash','Counter'],
}

strider.hometown = 'Riverdale';
console.table(strider);



export {};