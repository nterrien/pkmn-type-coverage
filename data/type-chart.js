function getTypeTable(game) {
    switch (game) {
        case "RBY":
            // Gen 1 type chart    
            return {
                "Normal": { "immunes": ["Ghost"], "resisted": ["Rock"], "effective": [] },
                "Fighting": { "immunes": ["Ghost"], "resisted": ["Poison", "Flying", "Psychic", "Bug"], "effective": ["Normal", "Ice", "Rock"] },
                "Flying": { "immunes": [], "resisted": ["Electric", "Rock"], "effective": ["Grass", "Fighting", "Bug"] },
                "Poison": { "immunes": [], "resisted": ["Poison", "Ground", "Rock", "Ghost"], "effective": ["Grass", "Bug"] },
                "Ground": { "immunes": ["Flying"], "resisted": ["Grass", "Bug"], "effective": ["Fire", "Electric", "Poison", "Rock"] },
                "Rock": { "immunes": [], "resisted": ["Fighting", "Ground"], "effective": ["Fire", "Ice", "Flying", "Bug"] },
                "Bug": { "immunes": [], "resisted": ["Fire", "Fighting", "Flying", "Ghost"], "effective": ["Grass", "Psychic", "Poison"] },
                "Ghost": { "immunes": ["Psychic", "Normal"], "resisted": [], "effective": ["Ghost"] },
                "Fire": { "immunes": [], "resisted": ["Fire", "Water", "Rock", "Dragon"], "effective": ["Grass", "Ice", "Bug"] },
                "Water": { "immunes": [], "resisted": ["Water", "Grass", "Dragon"], "effective": ["Fire", "Ground", "Rock"] },
                "Grass": { "immunes": [], "resisted": ["Fire", "Grass", "Poison", "Flying", "Bug", "Dragon"], "effective": ["Water", "Ground", "Rock"] },
                "Electric": { "immunes": ["Ground"], "resisted": ["Electric", "Grass", "Dragon"], "effective": ["Water", "Flying"] },
                "Psychic": { "immunes": [], "resisted": ["Psychic"], "effective": ["Fighting", "Poison"] },
                "Ice": { "immunes": [], "resisted": ["Water", "Ice"], "effective": ["Grass", "Ground", "Flying", "Dragon"] },
                "Dragon": { "immunes": [], "resisted": [], "effective": ["Dragon"] },
            };
        case "GSC":
        case "RSE":
        case "DPP":
        case "BW":
            // Gen 2-5 type chart    
            return {
                "Normal": { "immunes": ["Ghost"], "resisted": ["Rock", "Steel"], "effective": [] },
                "Fighting": { "immunes": ["Ghost"], "resisted": ["Poison", "Flying", "Psychic", "Bug"], "effective": ["Normal", "Ice", "Rock", "Dark", "Steel"] },
                "Flying": { "immunes": [], "resisted": ["Electric", "Rock", "Steel"], "effective": ["Grass", "Fighting", "Bug"] },
                "Poison": { "immunes": ["Steel"], "resisted": ["Poison", "Ground", "Rock", "Ghost"], "effective": ["Grass"] },
                "Ground": { "immunes": ["Flying"], "resisted": ["Grass", "Bug"], "effective": ["Fire", "Electric", "Poison", "Rock", "Steel"] },
                "Rock": { "immunes": [], "resisted": ["Fighting", "Ground", "Steel"], "effective": ["Fire", "Ice", "Flying", "Bug"] },
                "Bug": { "immunes": [], "resisted": ["Fire", "Fighting", "Poison", "Flying", "Ghost", "Steel"], "effective": ["Grass", "Psychic", "Dark"] },
                "Ghost": { "immunes": ["Normal"], "resisted": ["Dark", "Steel"], "effective": ["Psychic", "Ghost"] },
                "Fire": { "immunes": [], "resisted": ["Fire", "Water", "Rock", "Dragon"], "effective": ["Grass", "Ice", "Bug", "Steel"] },
                "Water": { "immunes": [], "resisted": ["Water", "Grass", "Dragon"], "effective": ["Fire", "Ground", "Rock"] },
                "Grass": { "immunes": [], "resisted": ["Fire", "Grass", "Poison", "Flying", "Bug", "Dragon", "Steel"], "effective": ["Water", "Ground", "Rock"] },
                "Electric": { "immunes": ["Ground"], "resisted": ["Electric", "Grass", "Dragon"], "effective": ["Water", "Flying"] },
                "Psychic": { "immunes": ["Dark"], "resisted": ["Psychic", "Steel"], "effective": ["Fighting", "Poison"] },
                "Ice": { "immunes": [], "resisted": ["Fire", "Water", "Ice", "Steel"], "effective": ["Grass", "Ground", "Flying", "Dragon"] },
                "Dragon": { "immunes": [], "resisted": ["Steel"], "effective": ["Dragon"] },
                "Steel": { "immunes": [], "resisted": ["Fire", "Water", "Electric", "Steel"], "effective": ["Ice", "Rock"] },
                "Dark": { "immunes": [], "resisted": ["Fighting", "Dark", "Steel"], "effective": ["Psychic", "Ghost"] },
            };
        default:
            // Gen 6-9 type chart    
            return {
                "Normal": { "immunes": ["Ghost"], "resisted": ["Rock", "Steel"], "effective": [] },
                "Fighting": { "immunes": ["Ghost"], "resisted": ["Poison", "Flying", "Psychic", "Bug", "Fairy"], "effective": ["Normal", "Ice", "Rock", "Dark", "Steel"] },
                "Flying": { "immunes": [], "resisted": ["Electric", "Rock", "Steel"], "effective": ["Grass", "Fighting", "Bug"] },
                "Poison": { "immunes": ["Steel"], "resisted": ["Poison", "Ground", "Rock", "Ghost"], "effective": ["Grass", "Fairy"] },
                "Ground": { "immunes": ["Flying"], "resisted": ["Grass", "Bug"], "effective": ["Fire", "Electric", "Poison", "Rock", "Steel"] },
                "Rock": { "immunes": [], "resisted": ["Fighting", "Ground", "Steel"], "effective": ["Fire", "Ice", "Flying", "Bug"] },
                "Bug": { "immunes": [], "resisted": ["Fire", "Fighting", "Poison", "Flying", "Ghost", "Steel", "Fairy"], "effective": ["Grass", "Psychic", "Dark"] },
                "Ghost": { "immunes": ["Normal"], "resisted": ["Dark"], "effective": ["Psychic", "Ghost"] },
                "Fire": { "immunes": [], "resisted": ["Fire", "Water", "Rock", "Dragon"], "effective": ["Grass", "Ice", "Bug", "Steel"] },
                "Water": { "immunes": [], "resisted": ["Water", "Grass", "Dragon"], "effective": ["Fire", "Ground", "Rock"] },
                "Grass": { "immunes": [], "resisted": ["Fire", "Grass", "Poison", "Flying", "Bug", "Dragon", "Steel"], "effective": ["Water", "Ground", "Rock"] },
                "Electric": { "immunes": ["Ground"], "resisted": ["Electric", "Grass", "Dragon"], "effective": ["Water", "Flying"] },
                "Psychic": { "immunes": ["Dark"], "resisted": ["Psychic", "Steel"], "effective": ["Fighting", "Poison"] },
                "Ice": { "immunes": [], "resisted": ["Fire", "Water", "Ice", "Steel"], "effective": ["Grass", "Ground", "Flying", "Dragon"] },
                "Dragon": { "immunes": ["Fairy"], "resisted": ["Steel"], "effective": ["Dragon"] },
                "Steel": { "immunes": [], "resisted": ["Fire", "Water", "Electric", "Steel"], "effective": ["Ice", "Rock", "Fairy"] },
                "Dark": { "immunes": [], "resisted": ["Fighting", "Dark", "Fairy"], "effective": ["Psychic", "Ghost"] },
                "Fairy": { "immunes": [], "resisted": ["Fire", "Poison", "Steel"], "effective": ["Fighting", "Dragon", "Dark"] }
            };
    }
}

function effectiveness(typeA, typeD, special) {
    e = typeTable[typeA];
    // Special for Scrappy, FreezeDry, Nihil Light or grounded pokemon.
    if (special["scrappy"] && typeD == "Ghost" && (typeA == "Normal" || typeA == "Fighting")) {
        return 1
    }
    if (special["freezedry"] && typeD == "Water" && typeA == "Ice") {
        return 2
    }
    if (special["nihillight"] && typeD == "Fairy" && typeA == "Dragon") {
        return 1
    }
    if (special["grounded"] && typeD == "Flying" && typeA == "Ground") {
        return 1
    }
    if (typeA == "Flying_Press") {
        return effectiveness("Fighting", typeD, special) * effectiveness("Flying", typeD, special)
    }
    if (e["immunes"].includes(typeD)) {
        return 0
    } else if (e["resisted"].includes(typeD)) {
        return 0.5
    } else if (e["effective"].includes(typeD)) {
        return 2
    } else {
        return 1
    }
}
