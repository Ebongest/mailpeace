import { useState, useEffect, useRef, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Shield, Map, Layers, BookOpen, AtSign, Trash2, Plus, Lock, CheckCircle, X, Menu, Mail, ChevronRight, LogOut, Zap, ShoppingBag, Bell, Megaphone, AlertTriangle, Newspaper, Users, Inbox, RefreshCw, ChevronDown, ChevronUp, Eye, Folder, Clock, Brain, TrendingUp, ExternalLink, AlertCircle } from "lucide-react";

const GOOGLE_CLIENT_ID = "565832191375-1kb1iqg6jq6td7sl2f3vr2knsj99ja8p.apps.googleusercontent.com";
const GMAIL_SCOPE = "https://www.googleapis.com/auth/gmail.readonly";
const GMAIL_BASE = "https://gmail.googleapis.com/gmail/v1/users/me";
const SUPA_URL = "https://msnmyeioszvqukguusdp.supabase.co";
const SUPA_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zbm15ZWlvc3p2cXVrZ3V1c2RwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMTM4NDUsImV4cCI6MjA5MTY4OTg0NX0.x0lnG1RnqP-MqxwzbZb-gWeF5uo_QpaEFSj-bysm0FQ";
const Y="#F3C400",N="#1B3A8A",ND="#0F2260",NL="#3A5FC0",W="#FFFFFF",WO="#FFFCF0",WD="#EDE098",BK="#080F2E",RED="#C0100C",GREY="#6B7090";
let gAccessToken = null;

export default function MailPeace() {
  return <div style={{minHeight:"100vh",background:Y,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"sans-serif"}}><div style={{background:"#1B3A8A",borderRadius:24,padding:"60px 48px",textAlign:"center",maxWidth:480,width:"100%"}}><div style={{fontSize:72,fontWeight:900,letterSpacing:"-0.03em",lineHeight:1}}><span style={{color:Y}}>MAIL</span><span style={{color:"white"}}>PEACE</span></div><div style={{color:"rgba(255,255,255,0.5)",fontSize:16,marginTop:12,lineHeight:1.65}}>Gmail integration loading...</div><div style={{marginTop:32}}><a href="https://accounts.google.com" style={{background:Y,color:"#1B3A8A",textDecoration:"none",borderRadius:12,padding:"16px 36px",fontSize:18,fontWeight:900,letterSpacing:"0.05em",display:"inline-block"}}>SIGN IN WITH GOOGLE</a></div></div></div>;
}
