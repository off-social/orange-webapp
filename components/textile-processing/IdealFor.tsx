"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

export type UseCase = {
  /** Path under /public. Left out until the artwork lands; the card keeps the
   *  32px slot reserved either way so the grid never reflows when it arrives. */
  icon?: string;
  title: string;
  /** Optional: a card can be a title alone. */
  desc?: string;
};

/** "Ideal for" tab panel: optional intro, a 3-column card grid, optional footnote. */
export default function IdealFor({
  title = "Ideal for",
  description,
  useCases,
  footnote,
}: {
  /** Section heading. Lets the same card grid serve other lists. */
  title?: string;
  description?: string;
  /** Cards fill a 3-column grid in author order. */
  useCases: UseCase[];
  footnote?: string;
}) {
  // Without any artwork, drop the 32px icon slot instead of leaving it blank.
  const hasIcons = useCases.some((u) => u.icon);

  return (
    <Box
      sx={{
        display: "flex",
        padding: {
          xs: "64px 16px 40px",
          md: "100px 40px 40px",
          lg: "100px 168px 40px 168px",
        },
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "24px",
        alignSelf: "stretch",
        background: "#FFF",
      }}
    >
      {/* Content column: heading, then 40px, then the card grid. 1104px is the
          authored grid width (1440 frame less the 168px side padding), applied
          as a cap so it stays centred rather than sprawling on ultrawide. */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "40px",
          flex: "1 0 0",
          maxWidth: "1104px",
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "#333",
            textAlign: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "24px", md: "40px" },
            fontWeight: 500,
            lineHeight: { xs: "31.2px", md: "52px" },
            letterSpacing: { xs: 0, md: "-1px" },
            m: 0,
          }}
        >
          {title}
        </Typography>

        {description && (
          <Typography
            sx={{
              color: "#707070",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "12px", md: "14px" },
              fontWeight: 500,
              lineHeight: { xs: "19.2px", md: "22.4px" },
              maxWidth: "730px",
              mt: "-32px",
            }}
          >
            {description}
          </Typography>
        )}

        {/* Card grid — 1 column on phones, 2 on tablets, 3 from desktop up. */}
        <Box
          sx={{
            display: "inline-grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gridAutoFlow: "row",
            rowGap: "16px",
            columnGap: "16px",
            alignSelf: "stretch",
          }}
        >
          {useCases.map((useCase) => (
            <Box
              key={useCase.title}
              sx={{
                display: "flex",
                padding: "16px",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
                // Stretching to the grid row keeps every card in a row the same
                // height even though the copy lengths differ.
                alignSelf: "stretch",
                gridRow: "span 1",
                gridColumn: "span 1",
                justifySelf: "stretch",
                borderRadius: "16px",
                border: "1px solid #E0E0E0",
                background: "#FFF",
              }}
            >
              {hasIcons && (
                <Box
                  sx={{
                    width: "32px",
                    height: "32px",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {useCase.icon && (
                    <Image
                      src={useCase.icon}
                      alt=""
                      width={32}
                      height={32}
                      aria-hidden
                    />
                  )}
                </Box>
              )}

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    color: "#333",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    lineHeight: "22.4px",
                    m: 0,
                  }}
                >
                  {useCase.title}
                </Typography>
                {useCase.desc && (
                  <Typography
                    sx={{
                      color: "#707070",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      lineHeight: "19.2px",
                    }}
                  >
                    {useCase.desc}
                  </Typography>
                )}
              </Box>
            </Box>
          ))}
        </Box>
        {footnote && (
          <Typography
            sx={{
              color: "#707070",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "12px", md: "14px" },
              fontWeight: 500,
              lineHeight: { xs: "19.2px", md: "22.4px" },
              maxWidth: "730px",
            }}
          >
            {footnote}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
