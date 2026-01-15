//==================================================================================================================================
// Classes and Functions / Methods
//==================================================================================================================================

const { randomInt } = require('node:crypto')
const { exit } = require('node:process')

class Character {
    constructor (name, health, actions) {
        this.name = name
        this.health = health
        this.actions = actions
    }



    playerOptions(actions) {
        console.clear()
        console.log("Name: ", this.name, " \t Health:", this.health, " \t\t Target: ", target, "\n")
        index = 1

        actions.forEach(action => {
            console.log(index, ". ", action)
            index++;
        });    
        
        console.log(index, ". ", "Exit")



        const readline = require('node:readline');

        const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        });

        rl.question(`\n\"What will I do?\"\n`, option => {
        rl.close();


            if(option == '1') {
                hendrickAttacks.attackOptions(hendrickAttacks.target, hendrickAttacks.name, hendrickAttacks.damage, hendrickAttacks.limit);
            }

            else if (option == '2') {
                hendrickItems.itemOptions(hendrickItems.target, hendrickItems.name, hendrickItems.effect, hendrickItems.potency, hendrickItems.limit);
            }

            else if (option == '3') {
                hendrickSpeeches.speechOptions(hendrickSpeeches.target, hendrickSpeeches.type, hendrickSpeeches.speech);
            }

            else if (option == '4') {
                if (target == undefined) {
                    target = npcsList[ALTindex]
                    ALTindex++
                    hendrick.playerOptions(actions)
                }
                else {
                    console.clear("")
                    console.log("You can't run away now.\n(Wait 3 seconds)")
                    setTimeout(() => {
                        hendrick.playerOptions(actions)
                    }, 3000);
                }
            }

            else if (option == '5') {
                exit()
            }
            
            else {
                hendrick.playerOptions(actions)
            }

        });

    }





    npcOptions() {
        console.clear("")
        index = 1

        actions.forEach(action => {
            console.log(index, ". ", action)
            index++;
        });    

        console.log("\n\"What is he going to do?\"")


        if(npcOption == '1') {
            target = hendrick.name
            gotwAttacks.attackOptions(gotwAttacks.target, gotwAttacks.name, gotwAttacks.damage, gotwAttacks.limit);
        }

        else if (npcOption == '2') {
            target = hendrick.name
            gotwSpeeches.speechOptions(gotwSpeeches.target, gotwSpeeches.type, gotwSpeeches.speech);
        }

        else {
            console.clear("")
            console.log("...")
            setTimeout(() => {
                hendrick.playerOptions(actions)
            }, 2000);
        }
    }
}





class Attacks {
    constructor (target, name, damage, limit) {
        this.target = target
        this.name = name
        this.damage = damage
        this.limit = limit
    }


    
    attackOptions(target, attacks, atkDamage, atkLimit) {
        console.clear()
        console.log("Name: ", hendrick.name, " \t Health:", hendrick.health, " \t\t Target: ", target, "\n")
        index = 1

        attacks.forEach(attack => {
            if (index == 1 || index == 2) {
                console.log(index, ". ", attack, " \t\t | ", atkDamage[index-1], " Damage \t | ", atkLimit[index-1], " Attacks")
            }
            else {
                console.log(index, ". ", attack, " \t | ", atkDamage[index-1], " Damage \t | ", atkLimit[index-1], " Attacks")  
            }
            index++;
        });    
        console.log(index, ". ", "Back")



        const readline = require('node:readline');

        const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        });

        rl.question(`\n\"Wich attack?\"\n`, option => {
        rl.close();


            if(option == '1') {
                if (target == 'Guardian of the Wall') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[0], "!\nDealt", hendrickAttacks.damage[0], " Damage to", gotw.name, ".")
                    gotw.health -= hendrickAttacks.damage[0]
                    setTimeout(() => {
                        gotw.attackOptions(hendrick.name, gotwAttacks.name, gotwAttacks.damage, gotwAttacks.limit);
                    }, 2000);
                }
                else if (target == 'King Fungus of the Deep') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[0], "!\nDealt", hendrickAttacks.damage[0], " Damage to", kfotd.name, ".")
                    kfotd.health -= hendrickAttacks.damage[0]
                    setTimeout(() => {
                        kfotd.attackOptions(hendrick.name, kfotdAttacks.name, kfotdAttacks.damage, kfotdAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Guardian of Eternal Blood') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[0], "!\nDealt", hendrickAttacks.damage[0], " Damage to", goeb.name, ".")
                    goeb.health -= hendrickAttacks.damage[0]
                    setTimeout(() => {
                        goeb.attackOptions(hendrick.name, goebAttacks.name, goebAttacks.damage, goebAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Sovereign of the Sprores') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[0], "!\nDealt", hendrickAttacks.damage[0], " Damage to", sots.name, ".")
                    sots.health -= hendrickAttacks.damage[0]
                    setTimeout(() => {
                        sots.attackOptions(hendrick.name, sotsAttacks.name, sotsAttacks.damage, sotsAttacks.limit);
                    }, 2000);
                }
                else {
                    console.clear("")
                    console.log("There is no target to attack.\n(Wait 2 seconds)")
                    setTimeout(() => {
                        hendrick.playerOptions(hendrick.actions)
                    }, 2000);
                }
            }

            else if (option == '2') {
                if (target == 'Guardian of the Wall') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[1], "!\nDealt", hendrickAttacks.damage[1], " Damage to", gotw.name, ".")
                    gotw.health -= hendrickAttacks.damage[1]
                    setTimeout(() => {
                        gotw.attackOptions(hendrick.name, gotwAttacks.name, gotwAttacks.damage, gotwAttacks.limit);
                    }, 2000);
                }
                else if (target == 'King Fungus of the Deep') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[1], "!\nDealt", hendrickAttacks.damage[1], " Damage to", kfotd.name, ".")
                    kfotd.health -= hendrickAttacks.damage[1]
                    setTimeout(() => {
                        kfotd.attackOptions(hendrick.name, kfotdAttacks.name, kfotdAttacks.damage, kfotdAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Guardian of Eternal Blood') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[1], "!\nDealt", hendrickAttacks.damage[1], " Damage to", goeb.name, ".")
                    goeb.health -= hendrickAttacks.damage[1]
                    setTimeout(() => {
                        goeb.attackOptions(hendrick.name, goebAttacks.name, goebAttacks.damage, goebAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Sovereign of the Sprores') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[1], "!\nDealt", hendrickAttacks.damage[1], " Damage to", sots.name, ".")
                    sots.health -= hendrickAttacks.damage[1]
                    setTimeout(() => {
                        sots.attackOptions(hendrick.name, sotsAttacks.name, sotsAttacks.damage, sotsAttacks.limit);
                    }, 2000);
                }
                else {
                    console.clear("")
                    console.log("There is no target to attack.\n(Wait 2 seconds)")
                    setTimeout(() => {
                        hendrick.playerOptions(hendrick.actions)
                    }, 2000);
                }
            }

            else if (option == '3') {
                if (target == 'Guardian of the Wall') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[2], "!\nDealt", hendrickAttacks.damage[2], " Damage to", gotw.name, ".")
                    gotw.health -= hendrickAttacks.damage[2]
                    setTimeout(() => {
                        gotw.attackOptions(hendrick.name, gotwAttacks.name, gotwAttacks.damage, gotwAttacks.limit);
                    }, 2000);
                }
                else if (target == 'King Fungus of the Deep') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[2], "!\nDealt", hendrickAttacks.damage[2], " Damage to", kfotd.name, ".")
                    kfotd.health -= hendrickAttacks.damage[2]
                    setTimeout(() => {
                        kfotd.attackOptions(hendrick.name, kfotdAttacks.name, kfotdAttacks.damage, kfotdAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Guardian of Eternal Blood') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[2], "!\nDealt", hendrickAttacks.damage[2], " Damage to", goeb.name, ".")
                    goeb.health -= hendrickAttacks.damage[2]
                    setTimeout(() => {
                        goeb.attackOptions(hendrick.name, goebAttacks.name, goebAttacks.damage, goebAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Sovereign of the Sprores') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[2], "!\nDealt", hendrickAttacks.damage[2], " Damage to", sots.name, ".")
                    sots.health -= hendrickAttacks.damage[2]
                    setTimeout(() => {
                        sots.attackOptions(hendrick.name, sotsAttacks.name, sotsAttacks.damage, sotsAttacks.limit);
                    }, 2000);
                }
                else {
                    console.clear("")
                    console.log("There is no target to attack.\n(Wait 2 seconds)")
                    setTimeout(() => {
                        hendrick.playerOptions(hendrick.actions)
                    }, 2000);
                }
            }

            else if (option == '4') {
                if (target == 'Guardian of the Wall') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[3], "!\nDealt", hendrickAttacks.damage[3], " Damage to", gotw.name, ".")
                    gotw.health -= hendrickAttacks.damage[3]
                    setTimeout(() => {
                        gotw.attackOptions(hendrick.name, gotwAttacks.name, gotwAttacks.damage, gotwAttacks.limit);
                    }, 2000);
                }
                else if (target == 'King Fungus of the Deep') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[3], "!\nDealt", hendrickAttacks.damage[3], " Damage to", kfotd.name, ".")
                    kfotd.health -= hendrickAttacks.damage[3]
                    setTimeout(() => {
                        kfotd.attackOptions(hendrick.name, kfotdAttacks.name, kfotdAttacks.damage, kfotdAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Guardian of Eternal Blood') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[3], "!\nDealt", hendrickAttacks.damage[3], " Damage to", goeb.name, ".")
                    goeb.health -= hendrickAttacks.damage[3]
                    setTimeout(() => {
                        goeb.attackOptions(hendrick.name, goebAttacks.name, goebAttacks.damage, goebAttacks.limit);
                    }, 2000);
                }
                else if (target == 'Sovereign of the Sprores') {
                    console.clear("")
                    inCombat = true
                    console.log("You used", hendrickAttacks.name[3], "!\nDealt", hendrickAttacks.damage[3], " Damage to", sots.name, ".")
                    sots.health -= hendrickAttacks.damage[3]
                    setTimeout(() => {
                        sots.attackOptions(hendrick.name, sotsAttacks.name, sotsAttacks.damage, sotsAttacks.limit);
                    }, 2000);
                }
                else {
                    console.clear("")
                    console.log("There is no target to attack.\n(Wait 2 seconds)")
                    setTimeout(() => {
                        hendrick.playerOptions(hendrick.actions)
                    }, 2000);
                }
            }

            else if (option == '5') {
                hendrick.playerOptions(hendrick.actions);
            }

            else {
                hendrickAttacks.attackOptions(this.name, this.damage, this.limit);
            }


        });

    }
}





class Items {
    constructor (target, name, effect, potency, limit) {
        this.target = target
        this.name = name
        this.effect = effect
        this.potency = potency
        this.limit = limit
    }

    itemOptions(target, items, itmEffect, itmPotency, itmLimit) {
        console.clear()
        console.log("Name: ", hendrick.name, " \t Health:", hendrick.health, " \t\t Target: ", target, "\n")
        index = 1

        items.forEach(item => {
            console.log(index, ". ", item, "\t | Effect: ", itmEffect[index-1], "\t | ", itmPotency[index-1], " Power \t |", itmLimit[index-1], "Uses")
            index++;
        });    
        console.log(index, ". ", "Back")



        const readline = require('node:readline');

        const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        });

        rl.question(`\n\"I need to use something\"\n`, option => {
        rl.close();


            if (option == '1') {
                console.clear("")
                if (hendrick.health >= 100) {
                    console.log("You can't use this item at Max Health.")
                }
                else {
                    if (hendrick.health < 100 && hendrick.health >= 90) {
                        hendrick.health = 100
                        console.log("You used a Healing Potion.\nRestored 10 HP.\nYou are at Max Health.")
                    }
                    else {
                        hendrick.health += 10;
                        console.log("You used a Healing Potion.\nRestored 10 HP.")
                    }
                }                
                setTimeout(() => {
                    hendrick.playerOptions(hendrick.actions)
                }, 3000);
            }

            else if (option == '2') {
                console.clear("")
                if (hendrick.health >= 100) {
                    console.log("You can't use this item at Max Health.")
                }
                else {
                    if (hendrick.health < 100 && hendrick.health >= 80) {
                        hendrick.health = 100
                        console.log("You used a Healing Mushroom.\nRestored 20 HP.\nYou are at Max Health.")
                    }
                    else {
                        hendrick.health += 20;
                        console.log("You used a Healing Mushroom.\nRestored 20 HP.")
                    }
                }
                setTimeout(() => {
                    hendrick.playerOptions(hendrick.actions)
                }, 3000);
            }
            else if (option == '3') {
                hendrick.playerOptions(hendrick.actions);
            }

            else {
                hendrickItems.itemOptions(this.name, this.effect, this.potency, this.limit);
            }


        });

    }
}





class Speeches {
    constructor (target, type, speech) {
        this.target = target
        this.type = type
        this.speech = speech
    }

    speechOptions(speechTargets, speechTypes, speeches) {
        console.clear()
        console.log("Name: ", hendrick.name, " \t Health:", hendrick.health, " \t\t Target: ", target, "\n")
        if (target == gotw.name) {
            index = 1
        }
        else if (target == kfotd.name) {
            index = 4
        }
        else if (target == goeb.name) {
            index = 7
        }
        else if (target == sots.name) {
            index = 10
        }
        else {
            console.clear("")
            console.log("I don't see anyone to talk around.\n(Wait 2 seconds)")
            setTimeout(() => {
                hendrick.playerOptions(hendrick.actions)
            }, 2000);
        }
        
        if (target != undefined) {
            speechTypes.forEach(type => {
                console.log(index, ". ", speeches[index-1], " (", type, ")")
                index++;
            });    
            console.log(index, ". ", "Back")



            const readline = require('node:readline');

            const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            });

            rl.question(`\n\"What will I say?\"\n`, option => {
            rl.close();


                if(option == '1') {
                    
                }

                else if (option == '2') {
                    
                }

                else if (option == '3') {
                    
                }

                else if (option == '4') {
                    hendrick.playerOptions(hendrick.actions);
                }

                else {
                    hendrickSpeeches.speechOptions(this.target, this.type, this.speech);
                }


            });
        }
    }
}

//==================================================================================================================================
//
//==================================================================================================================================

let index = 1
let ALTindex = 0

let npcOption
let inCombat = false
let target
const npcsList = ['Guardian of the Wall', 'King Fungus of the Deep', 'Guardian of Eternal Blood', 'Sovereign of the Sprores']

const playerActions = ['Attack', 'Use Item', 'Talk', 'Walk']
const npcActions = ['Attack', 'Talk']



const hendrick = new Character('Hendrick', 100, playerActions)
hendrick.playerOptions(hendrick.actions);
const hendrickAttacks = new Attacks(target, ['Claws', 'Vines', 'Explosive Potion', 'Toxic Mushroom'],  [10, 8, 20, 13], [18, 20, 3, 5])
const hendrickItems = new Items(target, ['Healing Potion', 'Healing Mushroom'], ["Heal", "Heal"], [10, 20], [8, 5])
const hendrickSpeeches = new Speeches(target, 
    ['Taunt', '\"Alliance\"', 'Dialog'], 
    ['I\'m going to pass through here, whether you like it or not.', 'Look, I\'m one of yours, so let me pass here.', 'What are you?',
    'Is the fish upset?', 'I can help you, but before I need to move on.','Why do you have so much mushrooms? AND WHY ARE YOU GIANT??!', 
    'Blood? I was expecting something more.', 'Your leader called me, so L.E.T M.E P.A.S.S.','WOW, That\'s so AWESOME!',
    'Your reign ends here.', 'Let me join you, I can prove my value.', 'A primordial being made of mushrooms. You must be the Sovereign of the Spores.'])




const gotw = new Character('Guardian of the Wall', 100, npcActions)
const gotwAttacks = new Attacks(target, ['Mace', 'Dash', 'Earthquake', 'Crush'],  [5, 7, 12, 9], [30, 20, 10, 15])
const gotwSpeeches = new Speeches(target, ['Answer'], ['I don\'t even know. Now go away.'])

const kfotd = new Character('King Fungus of the Deep', 120, npcActions)
const kfotdAttacks = new Attacks(target, ['Impact', 'Mushrooms', 'Scales', 'Water Jet'],  [5, 8, 10, 15], [30, 20, 15, 10])
const kfotdpeeches = new Speeches(target, ['Answer'], ['Get out of my sight.'])

const goeb = new Character('Guardian of Eternal Blood', 140, npcActions)
const goebAttacks = new Attacks(target, ['Spear', 'Blood Projectiles', 'Pools of Blood ', 'Ambush'],  [6, 8, 7, 18], [30, 15, 20, 8])
const goebSpeeches = new Speeches(target, ['Answer'], ['Be awesome isn\'t the same of be nice, disappear or I\'ll make you disappear.'])

const sots = new Character('Sovereign of the Sprores', 160, npcActions)
const sotsAttacks = new Attacks(target, ['Roots', 'Mushrooms', 'Explosive Crush', 'Slash'],  [13, 8, 10, 9], [10, 30, 15, 20])
const sotsSpeeches = new Speeches(target, ['Answer'], ['Yeah, I\'m a Sovereign, that\'s why you will die if you don\'t go back.'])