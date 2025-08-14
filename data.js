// Data for Traditional Musical Instruments Educational App

const educationalData = {
    // Discussion starter questions
    discussionQuestions: [
        "Mengapa setiap daerah di Indonesia memiliki alat musik tradisional yang berbeda-beda?",
        "Bagaimana pengaruh lingkungan alam terhadap jenis alat musik yang dikembangkan di suatu daerah?",
        "Apa peran alat musik tradisional dalam upacara adat dan kehidupan sosial masyarakat?",
        "Bagaimana cara melestarikan alat musik tradisional di era modern seperti sekarang?",
        "Mengapa penting bagi generasi muda untuk mempelajari alat musik tradisional?",
        "Apa hubungan antara alat musik tradisional dengan identitas budaya suatu daerah?"
    ],

    // Classification of traditional instruments
    instrumentClassification: {
        idiophone: {
            title: "Idiophone (Alat Musik yang Berbunyi dari Badan Instrumen Itu Sendiri)",
            description: "Alat musik yang menghasilkan suara dari getaran badan instrumen itu sendiri ketika dipukul, diguncang, atau digesek.",
            examples: [
                {
                    name: "Gamelan",
                    region: "Jawa, Bali",
                    description: "Ensembel musik yang terdiri dari berbagai instrumen logam seperti gong, kenong, saron, dan bonang."
                },
                {
                    name: "Angklung",
                    region: "Jawa Barat",
                    description: "Alat musik dari bambu yang dimainkan dengan cara diguncang untuk menghasilkan bunyi yang merdu."
                },
                {
                    name: "Kolintang",
                    region: "Sulawesi Utara",
                    description: "Alat musik perkusi dari kayu yang dimainkan dengan cara dipukul menggunakan stik khusus."
                }
            ]
        },
        membranophone: {
            title: "Membranophone (Alat Musik Berdawai Kulit)",
            description: "Alat musik yang menghasilkan suara dari getaran membran atau kulit yang direntangkan.",
            examples: [
                {
                    name: "Gendang",
                    region: "Seluruh Indonesia",
                    description: "Alat musik perkusi dengan kulit hewan yang direntangkan pada rangka kayu atau logam."
                },
                {
                    name: "Tifa",
                    region: "Papua, Maluku",
                    description: "Gendang tradisional berbentuk tabung dengan satu sisi tertutup kulit."
                },
                {
                    name: "Bedug",
                    region: "Jawa",
                    description: "Gendang besar yang biasanya digunakan dalam masjid untuk menandai waktu sholat."
                }
            ]
        },
        chordophone: {
            title: "Chordophone (Alat Musik Berdawai)",
            description: "Alat musik yang menghasilkan suara dari getaran dawai atau senar yang direntangkan.",
            examples: [
                {
                    name: "Kecapi",
                    region: "Jawa Barat",
                    description: "Alat musik petik dengan dawai yang dimainkan dengan jari atau plektrum."
                },
                {
                    name: "Sasando",
                    region: "Nusa Tenggara Timur",
                    description: "Alat musik petik dari daun lontar dengan dawai yang menghasilkan suara yang unik."
                },
                {
                    name: "Sape",
                    region: "Kalimantan",
                    description: "Alat musik petik tradisional suku Dayak dengan 3-4 senar."
                }
            ]
        },
        aerophone: {
            title: "Aerophone (Alat Musik Tiup)",
            description: "Alat musik yang menghasilkan suara dari getaran kolom udara di dalam instrumen.",
            examples: [
                {
                    name: "Suling",
                    region: "Seluruh Indonesia",
                    description: "Alat musik tiup dari bambu dengan lubang-lubang untuk mengatur nada."
                },
                {
                    name: "Terompet Batak",
                    region: "Sumatera Utara",
                    description: "Alat musik tiup tradisional Batak yang terbuat dari tanduk kerbau."
                },
                {
                    name: "Serunai",
                    region: "Sumatera",
                    description: "Alat musik tiup dengan lidah ganda yang menghasilkan suara yang khas."
                }
            ]
        }
    },

    // Quiz questions with multiple choice answers
    quizQuestions: [
        {
            question: "Alat musik angklung berasal dari daerah mana?",
            options: [
                "Jawa Tengah",
                "Jawa Barat",
                "Jawa Timur",
                "Banten"
            ],
            correct: 1,
            explanation: "Angklung adalah alat musik tradisional yang berasal dari Jawa Barat, terbuat dari bambu dan dimainkan dengan cara diguncang."
        },
        {
            question: "Gamelan termasuk dalam klasifikasi alat musik...",
            options: [
                "Membranophone",
                "Chordophone",
                "Aerophone",
                "Idiophone"
            ],
            correct: 3,
            explanation: "Gamelan termasuk idiophone karena menghasilkan suara dari getaran badan instrumen itu sendiri ketika dipukul."
        },
        {
            question: "Alat musik tifa berasal dari daerah...",
            options: [
                "Sumatera",
                "Jawa",
                "Papua dan Maluku",
                "Kalimantan"
            ],
            correct: 2,
            explanation: "Tifa adalah gendang tradisional yang berasal dari Papua dan Maluku, berbentuk tabung dengan satu sisi tertutup kulit."
        },
        {
            question: "Sasando adalah alat musik tradisional yang berasal dari...",
            options: [
                "Nusa Tenggara Timur",
                "Nusa Tenggara Barat",
                "Bali",
                "Sulawesi"
            ],
            correct: 0,
            explanation: "Sasando adalah alat musik petik tradisional dari Nusa Tenggara Timur yang terbuat dari daun lontar."
        },
        {
            question: "Kolintang dimainkan dengan cara...",
            options: [
                "Dipetik",
                "Ditiup",
                "Dipukul",
                "Diguncang"
            ],
            correct: 2,
            explanation: "Kolintang dimainkan dengan cara dipukul menggunakan stik khusus untuk menghasilkan berbagai nada."
        },
        {
            question: "Alat musik yang termasuk dalam kategori chordophone adalah...",
            options: [
                "Gendang",
                "Kecapi",
                "Suling",
                "Angklung"
            ],
            correct: 1,
            explanation: "Kecapi termasuk chordophone karena menghasilkan suara dari getaran dawai atau senar."
        },
        {
            question: "Bahan utama pembuatan angklung adalah...",
            options: [
                "Kayu",
                "Bambu",
                "Logam",
                "Kulit hewan"
            ],
            correct: 1,
            explanation: "Angklung terbuat dari bambu yang dipotong dan diatur sedemikian rupa untuk menghasilkan nada tertentu."
        },
        {
            question: "Suling termasuk dalam kategori alat musik...",
            options: [
                "Idiophone",
                "Membranophone",
                "Chordophone",
                "Aerophone"
            ],
            correct: 3,
            explanation: "Suling termasuk aerophone karena menghasilkan suara dari getaran kolom udara di dalam instrumen."
        }
    ]
};

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = educationalData;
}
