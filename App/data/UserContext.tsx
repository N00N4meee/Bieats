import React, { createContext, useContext, useState } from "react";

type User = {
  nim: string;
  fullname: string;
  email: string;
  password: string;
  phoneNumber: string;
};

type UserContextType = {
  users: User[];
  addUser: (user: User) => void;
  currentUser: User | null;
  loginUser: (user: User) => void;
};

const UserContext = createContext<UserContextType>({
  users: [],
  addUser: () => {},
  currentUser: null,
  loginUser: () => {},
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([
    {
      nim: "2702223582",
      fullname: "David Goanli",
      email: "kepen@binus.ac.id",
      password: "12345",
    },
    {
      nim: "2702217390",
      fullname: "Ian Hadisurya Budiman",
      email: "ian.budiman@binus.ac.id",
      password: "12345",
    },
    {
      nim: "2702296110",
      fullname: "Michael Antonius",
      email: "michael.antonius@binus.ac.id",
      password: "12345",
    },
    {
      nim: "2702219654",
      fullname: "Nathan Alexius Tannos",
      email: "nathan.tannos@binus.ac.id",
      password: "12345",
    },
    {
      nim: "2702375840",
      fullname: "Nathaniel Nicholas Halim",
      email: "nathaniel.halim@binus.ac.id",
      password: "12345",
    },
  ]);

  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  const loginUser = (user: User) => {
    setCurrentUser(user);
  };

  return (
    <UserContext.Provider value={{ users, addUser, currentUser, loginUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => useContext(UserContext);
