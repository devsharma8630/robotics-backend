import { Request, Response } from "express";
import { supabase } from "../services/supabaseClient";
import { validateEnquiry } from "../utils/validateEnquiry";
import { ApiErrorResponse, ApiSuccessResponse, EnquiryRecord } from "../types";

export async function createEnquiry(req: Request, res: Response) {
  const { name, email, phone } = req.body ?? {};

  const { isValid, errors } = validateEnquiry({ name, email, phone });

  if (!isValid) {
    const response: ApiErrorResponse = {
      success: false,
      message: "Validation failed",
      errors,
    };
    return res.status(400).json(response);
  }

  try {
    const { data, error } = await supabase
      .from("enquiries")
      .insert([
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
        },
      ])
      .select()
      .single<EnquiryRecord>();

    if (error) {
      console.error("Supabase insert error:", error.message);
      const response: ApiErrorResponse = {
        success: false,
        message: "Could not save your registration. Please try again.",
      };
      return res.status(500).json(response);
    }

    const response: ApiSuccessResponse<EnquiryRecord> = {
      success: true,
      message: "Registration submitted successfully",
      data,
    };
    return res.status(201).json(response);
  } catch (err) {
    console.error("Unexpected enquiry error:", err);
    const response: ApiErrorResponse = {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
    return res.status(500).json(response);
  }
}
