import {
  CHANGE_USER_DATA,
  CHANGE_USER_DATA_FAILED,
  FETCH_USER,
  FETCH_USER_FAILED,
  STORE_USER,
} from "../../types/user/user";
import { getUser, modifyUser } from "../../../transport/api/userApi";
import { ModifyUserDto } from "../../../transport/dtos/ModifyUserDto";

export const fetchUser = (id: string) => {
  return async (dispatch: any) => {
    dispatch({ type: FETCH_USER });
    try {
      const response = await getUser(id);
      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.data;
      dispatch({
        type: STORE_USER,
        user: responseData,
      });
    } catch (error) {
      dispatch({
        type: FETCH_USER_FAILED,
      });
    }
  };
};

export const changeUser = (id: string, modifiedData: ModifyUserDto) => {
  return async (dispatch: any) => {
    dispatch({ type: CHANGE_USER_DATA });
    try {
      const response = await modifyUser(id, modifiedData);
      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.data;
      dispatch({
        type: STORE_USER,
        user: responseData,
      });
    } catch (e) {
      dispatch({ type: CHANGE_USER_DATA_FAILED });
      console.log(e);
    }
  };
};
