export function createOrder(order) {
    console.log(order);
    return new Promise(async (resolve) => {
        const response = await fetch('http://localhost:8080/orders', {
            method: 'POST',
            body: JSON.stringify(order),
            headers: { 'content-type': 'application/json' },
        });
        // console.log(response);      
        const data = await response.json();
        resolve({ data })
    })
}

export function fetchAllOrders(sort) {

    let queryString = '';

    for (let key in sort) {
        queryString += `${key}=${sort[key]}&`;
    }

    return new Promise(async (resolve) => {
        const response = await fetch('http://localhost:8080/orders?' + queryString);
        const data = await response.json();
        // const totalOrders = await response.headers.get('X-Total-Count')
        resolve({ data: { orders: data } });
    })
}