// src/Helper/TextHelper.ts

export const truncateText = (text, limit = 24) => {
    if (!text) return "";
    
    if (text.length <= limit) {
      return text;
    }
      return text.substring(0, limit) + "...";
  };