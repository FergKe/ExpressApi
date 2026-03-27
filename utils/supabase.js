import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://mock.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'mock-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const uploadAvatarToSupabase = async (file) => {
    if (!file) return null;

    const fileExt = file.originalname.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `public/${fileName}`;

    const { data, error } = await supabase.storage
        .from('avatars')
        .upload(filePath, file.buffer, {
            contentType: file.mimetype,
            upsert: true
        });

    if (error) {
        throw error;
    }

    const { data: publicData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

    return publicData.publicUrl;
};
