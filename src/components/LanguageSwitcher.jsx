// import React from 'react';
// import { useTranslation } from 'react-i18next';
//
// const LanguageSwitcher = () => {
//   const { i18n } = useTranslation();
//   const current = i18n.language || 'en';
//
//   const setLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     try {
//       localStorage.setItem('i18nextLng', lng);
//     } catch (e) {}
//   };
//
//   return (
//     <div className="language-switcher">
//       <select value={current} onChange={(e) => setLanguage(e.target.value)} aria-label="Language">
//         <option value="en">English</option>
//         <option value="ar">العربية</option>
//       </select>
//     </div>
//   );
// };
//
// export default LanguageSwitcher;


import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import enFlag from "../assets/img/en.png";
import arFlag from "../assets/img/ar.png";
import { Menu, MenuItem, Button, ListItemIcon, ListItemText } from "@mui/material";

const languages = [
  { code: "en", label: "EN", flag: enFlag },
  { code: "ar", label: "AR", flag: arFlag },

];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);

  const currentLang = i18n.language || "en";

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    try {
      localStorage.setItem("i18nextLng", lng);
    } catch (e) {}
    handleClose();
  };

  return (
    <div>
      <Button
        variant="outlined"
        onClick={handleOpen}
        style={{ textTransform: "none" }}
      >
        {currentLang.toUpperCase()}
      </Button>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {languages
          .filter((lang) => lang.code !== currentLang)
          .map((lang) => (
            <MenuItem key={lang.code} onClick={() => changeLanguage(lang.code)}>
              <ListItemIcon>
                <img src={lang.flag} alt={lang.label} style={{ width: 20 }} />
              </ListItemIcon>
              <ListItemText>{lang.label}</ListItemText>
            </MenuItem>
          ))}
      </Menu>
    </div>
  );
};

export default LanguageSwitcher;