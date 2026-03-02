import axiosClient from "./axiosClient"

const noteApi = {
    dataBoard: () => {
        return axiosClient.get("user/me/databoard")
    },
    cretaeTask: (dataForm) => {
        return axiosClient.post("notes/", dataForm);
    },
    updateTask: (dataForm, id) => {
        return axiosClient.put(`notes/${id}`, dataForm);
    },
    deleteTask: (id) => {
        return axiosClient.delete(`notes/${id}`, dataForm);
    }
}

export default noteApi;