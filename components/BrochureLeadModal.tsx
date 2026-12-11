"use client";

import { useBrochure, type BrochureRequest } from "@/data/BrochureContext";
import { submitForm } from "@/lib/forms";
import CloseIcon from "@mui/icons-material/Close";
import MailOutlineIcon from "@mui/icons-material/EmailOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useState } from "react";

/**
 * The form a reader fills in before a brochure downloads: name, phone and
 * email, then the PDF. The entry goes to the same spreadsheet the other forms
 * write to, on its own Brochure tab (see `google-apps-script/Code.gs`).
 *
 * Ported from the Colorix site's gate so both sites ask the same thing.
 */

const INPUT_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    fontFamily: "Inter, sans-serif",
    fontSize: "14px",
    color: "#111",
    "& fieldset": { borderColor: "#E5E5E5" },
    "&:hover fieldset": { borderColor: "#C0C0C0" },
    "&.Mui-focused fieldset": { borderColor: "#F6891F" },
  },
  "& input::placeholder": { color: "#9AA0A6", opacity: 1 },
  "& .MuiFormHelperText-root": {
    fontFamily: "Inter, sans-serif",
    fontSize: "11px",
    marginLeft: 0,
  },
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      component="label"
      sx={{
        display: "block",
        mb: "8px",
        fontFamily: "Inter, sans-serif",
        fontSize: "14px",
        fontWeight: 500,
        color: "#111",
      }}
    >
      {children}
      <Box component="span" sx={{ color: "#F6891F", ml: "2px" }}>
        *
      </Box>
    </Typography>
  );
}

/**
 * Hand the file over.
 *
 * A made-up anchor rather than `window.open`: a popup opened after an `await`
 * has lost the tap that started it and is blocked, and the `download`
 * attribute is what asks the browser to save rather than preview.
 */
function handOver(url: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = "";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function BrochureLeadModal() {
  const { request, closeGate } = useBrochure();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Dialog
      open={!!request}
      onClose={closeGate}
      fullScreen={fullScreen}
      maxWidth={false}
      fullWidth
      slotProps={{
        paper: {
          sx: fullScreen
            ? {
                width: "100%",
                maxWidth: "100%",
                m: 0,
                borderRadius: 0,
                bgcolor: "#FFF",
                boxShadow: "none",
                p: 0,
                overflowX: "hidden",
              }
            : {
                width: "450px",
                maxWidth: "450px",
                m: "32px",
                borderRadius: "12px",
                bgcolor: "#FFF",
                boxShadow: "10px 16px 40px 0 rgba(0, 0, 0, 0.40)",
                p: 0,
                overflowX: "hidden",
              },
        },
      }}
    >
      {/* Mounted fresh on each open, so the fields reset without an effect. */}
      {request && <BrochureForm request={request} closeGate={closeGate} />}
    </Dialog>
  );
}

type Errors = { name?: string; phone?: string; email?: string };

function BrochureForm({
  request,
  closeGate,
}: {
  request: BrochureRequest;
  closeGate: () => void;
}) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.phone.trim()) {
      next.phone = "Phone number is required";
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim())) {
      next.phone = "Enter a valid phone number";
    }
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = "Enter a valid email address";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!validate() || submitting) return;
    setSubmitting(true);

    try {
      await submitForm("brochure", {
        name: form.name.trim(),
        phone: `+91 ${form.phone.trim()}`,
        email: form.email.trim(),
        product: request.product,
        page: window.location.pathname,
      });
    } catch {
      // The entry is worth having, but the file is what was asked for: a
      // reader who filled the form in is not made to do it again because the
      // spreadsheet was unreachable.
    }

    window.gtag?.("event", "brochure_download", { product: request.product });

    // The file, and then out of the way. The browser's own download shelf is
    // the receipt.
    handOver(request.url);
    setSubmitting(false);
    closeGate();
  };

  return (
    <DialogContent sx={{ p: 0, overflowX: "hidden" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "12px",
          p: "24px 24px 8px",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: "Inter, sans-serif",
              fontSize: "18px",
              fontWeight: 600,
              color: "#111",
            }}
          >
            Download Brochure
          </Typography>
          <Typography
            sx={{
              mt: "4px",
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              color: "#707070",
            }}
          >
            {`Tell us where to reach you and the ${request.product} brochure is yours.`}
          </Typography>
        </Box>
        <IconButton
          onClick={closeGate}
          aria-label="Close"
          sx={{ mt: "-4px", mr: "-8px", color: "#707070" }}
        >
          <CloseIcon sx={{ fontSize: "20px" }} />
        </IconButton>
      </Box>

      <Box
        component="form"
        noValidate
        onSubmit={(e: React.FormEvent) => {
          e.preventDefault();
          submit();
        }}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          p: "8px 24px 24px",
        }}
      >
        <Box>
          <FieldLabel>Full Name</FieldLabel>
          <TextField
            fullWidth
            autoFocus
            name="name"
            autoComplete="name"
            placeholder="Your Full Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            error={!!errors.name}
            helperText={errors.name}
            sx={INPUT_SX}
          />
        </Box>

        <Box>
          <FieldLabel>Phone Number</FieldLabel>
          <TextField
            fullWidth
            type="tel"
            name="phone"
            autoComplete="tel-national"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            error={!!errors.phone}
            helperText={errors.phone}
            sx={INPUT_SX}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontFamily: "Inter, sans-serif",
                        fontSize: "14px",
                        color: "#111",
                        pr: "8px",
                        mr: "8px",
                        borderRight: "1px solid #E5E5E5",
                      }}
                    >
                      +91
                    </Box>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <PhoneOutlinedIcon sx={{ fontSize: "20px", color: "#666" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <Box>
          <FieldLabel>Email</FieldLabel>
          <TextField
            fullWidth
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            error={!!errors.email}
            helperText={errors.email}
            sx={INPUT_SX}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <MailOutlineIcon sx={{ fontSize: "20px", color: "#666" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <Button
          type="submit"
          disabled={submitting}
          startIcon={
            submitting ? (
              <CircularProgress size={16} sx={{ color: "#fff" }} />
            ) : (
              <FileDownloadOutlinedIcon sx={{ fontSize: "18px" }} />
            )
          }
          sx={{
            mt: "4px",
            bgcolor: "#F6891F",
            color: "#fff",
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            fontWeight: 500,
            py: "12px",
            boxShadow: "none",
            "&:hover": { bgcolor: "#e07a18", boxShadow: "none" },
            "&.Mui-disabled": { bgcolor: "#F6891F", color: "#fff", opacity: 0.7 },
          }}
        >
          {submitting ? "Preparing…" : "Submit & Download"}
        </Button>
      </Box>
    </DialogContent>
  );
}
