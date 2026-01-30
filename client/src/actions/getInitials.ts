export const getInitials = (value :string)=>{
    const words = value.split(" ");
        let initials = "";
        for (let i = 0; i < words.length; i += 1) {
            if (words.length === 1) {
                initials += words[i][0].toUpperCase();
                initials += words[i][1].toUpperCase();
            } else {
                initials += words[i][0].toUpperCase();
            }
        }
        return initials;
}