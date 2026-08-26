import { Appdata } from "../config/data-source";
import { User } from "../entities/User";
import { Request, Response } from "express";

const userRepository = Appdata.getRepository(User);

export const createuser = async (req: Request, res: Response) => {
  try {
    const { firstname, lastname, email, age, isActive } = req.body;

    const user = userRepository.create({
      firstname,
      lastname,
      email,
      age,
      isActive,
    });
    const saveuser = await userRepository.save(user);
    res.status(201).json(saveuser);
  } catch (error) {
    res.status(500).json({ message: "failed to create user", error });
  }
};

export const getuser = async (req: Request, res: Response) => {
  try {
    const user = await userRepository.find();
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "failed to create user", error });
  }
};

export const getuserbyid = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await userRepository.findOneBy({ id });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "failed to create user", error });
  }
};

export const updateuser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await userRepository.findOneBy({ id });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const { firstname, lastname, email, age, isActive } = req.body;

    user.firstname = firstname;
    user.lastname = lastname;
    user.email = email;
    user.age = age;
    user.isActive = isActive;

    const updateuser = await userRepository.save(user);
    res.json(updateuser);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update user",
      error,
    });
  }
};

export const deleteuser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await userRepository.findOneBy({ id });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    await userRepository.remove(user);
    res.json({
      message: "user delete successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update user",
      error,
    });
  }
};
