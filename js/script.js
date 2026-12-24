function getTicketType(age) {
    let type;

    if (age < 18) {
        type = 'საბავშვო';
    } else {
        type = 'სრული';
    }

    return type;
}

console.log(getTicketType(12));
console.log(getTicketType(30));