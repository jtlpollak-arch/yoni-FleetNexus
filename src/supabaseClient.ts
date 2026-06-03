import { createClient } from '@supabase/supabase-js';

// משיכת משתני הסביבה (URL ומפתח גישה ציבורי) מקובץ ה-.env שלנו
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// הגנה קריטית: וידוא שהמשתנים אכן קיימים כדי למנוע קריסה בשלב הריצה
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('חסרים משתני סביבה של Supabase. אנא ודא שקובץ ה-.env מוגדר כראוי.');
}

// יצירת הלקוח (Client) וייצוא שלו החוצה.
// כעת נוכל לייבא את "supabase" מכל קומפוננטה אחרת שניצור כדי לתקשר עם מסד הנתונים.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);