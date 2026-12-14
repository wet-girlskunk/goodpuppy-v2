export type ThemeType = {
  bg: string;
  t: string;
  p: string;
  p5: string;
  pos: string;
  neg: string;
}

export const themes = {
  blue: {
    bg: "#eaf8ff",
    t: "#14264b",
    p: "#35a4ff",
    p3: "#B2DEFF",
    p5: "#35a4ff4f",
    pos: "#04965e",
    neg: "#d42792",
  },

  pink: {
    bg: "rgb(253, 230, 247)",
    t: "#4d0731",
    p: "#ff81b5",
    p3: "#FEC7E2",
    p5: "#ff81b64f",
    pos: "#1dac1d",
    neg: "#fd5b7e",
  },

  green: {
    bg: "rgb(230, 253, 235)",
    t: "#053805",
    p: "#44c24a",
    p3: "#B2EAB7",
    p5: "#44c24a52",
    pos: "#57ad06",
    neg: "#e03d8a",
  },

  purple: {
    bg: "rgb(243, 220, 255)",
    t: "#250438",
    p3: "#DBC5E6",
    p: "#ae6cc9",
    p5: "#9d62b457",
    pos: "#178f61",
    neg: "#eb37b5",
  },

  orange: {
    bg: "rgb(253, 238, 230)",
    t: "#662e09",
    p: "#ec9d53",
    p3: "#F8D3B7",
    p5: "#ec9d5352",
    pos: "#6ea30a",
    neg: "#eb4337",
  },
};