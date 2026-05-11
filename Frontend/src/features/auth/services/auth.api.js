import axios from "axios"


const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

export async function register({ username, email, password }) {

    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })

        return response.data

    } catch (err) {

        console.log(err)

    }

}

export async function login({ email, password }) {

    try {

        const response = await api.post("/api/auth/login", {
            email, password
        })

        return response.data

    } catch (err) {
        console.log(err)
    }

}

export async function logout() {
    try {

<<<<<<< HEAD
        const response = await api.get("/api/auth/logout")

        return response.data

    } catch (err) {

    }
=======
    return response.data;
  } catch (err) {
    console.log(err);
  }
>>>>>>> 3ca01ba9e72d97a4ed68dc8abe0fcebca1d822d6
}

export async function getMe() {

    try {

        const response = await api.get("/api/auth/get-me")

        return response.data

    } catch (err) {
        console.log(err)
    }

}