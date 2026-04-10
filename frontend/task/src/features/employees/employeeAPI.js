import axios from "axios"

const API = "http://127.0.0.1:8000/api/employees/"

export const GetData = async () => {
  const res = await axios.get(API)
  return res.data
}

export const AddData = async (user) => {
  const res = await axios.post(API, user)
  return res.data
}

export const DeleteData = async (id) => {
  await axios.delete(API + id + "/")
}

export const UpdateData = async (data) => {
  const res = await axios.put(API + data.id + "/", data)
  return res.data
}