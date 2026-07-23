import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { appendFindingsToSheet } from "@/services/google-sheets";
const finding=z.object({id:z.string(),category:z.string(),severity:z.string(),title:z.string(),evidence:z.string(),recommendation:z.string(),status:z.string(),createdAt:z.string()});const report=z.object({conversation:z.object({filename:z.string(),counselor:z.string().optional(),messages:z.array(z.object({speaker:z.string(),role:z.string()}))}),score:z.number(),findings:z.array(finding)});
export async function POST(request:NextRequest){try{const {reports}=z.object({reports:z.array(report)}).parse(await request.json());const result=await appendFindingsToSheet(reports);return NextResponse.json(result);}catch{return NextResponse.json({error:"Google Sheets sync failed. Findings remain available for CSV export."},{status:502});}}
