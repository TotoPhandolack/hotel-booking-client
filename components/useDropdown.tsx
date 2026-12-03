import { useState } from "react";

const useDropdowns = () => {
  const [isGuest, setIsGuest] = useState(false);
  const [isCheckIn, setIsCheckIn] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const toggleGuest = () => setIsGuest((prev) => !prev);
  const toggleCheckIn = () => setIsCheckIn((prev) => !prev);
  const toggleLanguageDropdown = () => setIsLanguageOpen((prev) => !prev);
  const toggleUserDropdown = () => setIsUserOpen((prev) => !prev);

  return {
    isGuest,
    toggleGuest,
    isCheckIn,
    toggleCheckIn,
    isLanguageOpen,
    toggleLanguageDropdown,
    isUserOpen,
    toggleUserDropdown,
  };
};

export default useDropdowns;
