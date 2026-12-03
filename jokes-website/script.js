let myjokes = [
        {
            "category": "Dark",
            "type": "twopart",
            "setup": "Muslim women are horrible competitors.",
            "delivery": "No matter what they do, they always get beat.",
            "flags": {
                "nsfw": false,
                "religious": true,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 113,
            "safe": false,
            "lang": "en"
        },
        {
            "category": "Dark",
            "type": "single",
            "joke": "Dark humor is like food, not everyone gets it.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": true,
                "sexist": false,
                "explicit": true
            },
            "id": 162,
            "safe": false,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "single",
            "joke": "A SQL statement walks into a bar and sees two tables.\nIt approaches, and asks \"may I join you?\"",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 5,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Misc",
            "type": "twopart",
            "setup": "Why are cats so good at video games?",
            "delivery": "They have nine lives.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 255,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Misc",
            "type": "twopart",
            "setup": "I like my girls how I like my COVID.",
            "delivery": "19 and easily spread.",
            "flags": {
                "nsfw": true,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": true
            },
            "id": 167,
            "safe": false,
            "lang": "en"
        },
        {
            "category": "Pun",
            "type": "twopart",
            "setup": "What do you call 4 Mexicans in quicksand?",
            "delivery": "Quatro Sinko.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 177,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Dark",
            "type": "twopart",
            "setup": "What did the cannibal do after he dumped his girlfriend?",
            "delivery": "He wiped his ass.",
            "flags": {
                "nsfw": true,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": true
            },
            "id": 158,
            "safe": false,
            "lang": "en"
        },
        {
            "category": "Dark",
            "type": "twopart",
            "setup": "I was walking down the street and saw some black guy on a bike and it looked just like mine so I ran home to check.",
            "delivery": "Thankfully he was still chained up in my basement.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": true,
                "sexist": false,
                "explicit": false
            },
            "id": 124,
            "safe": false,
            "lang": "en"
        },
        {
            "category": "Misc",
            "type": "twopart",
            "setup": "I WRITE MY JOKES IN CAPITALS.",
            "delivery": "THIS ONE WAS WRITTEN IN PARIS.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 78,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Dark",
            "type": "single",
            "joke": "I don't know where I stand on abortion. I like killing babies, but I don't like giving women a choice.",
            "flags": {
                "nsfw": true,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": true,
                "explicit": true
            },
            "id": 228,
            "safe": false,
            "lang": "en"
        }
    ]
let index = Math.floor(Math.random()* (myjokes.length-1))
console.log(index)
jokes.innerHTML = myjokes[index].jokes