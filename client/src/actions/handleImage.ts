export const handleUploadClick = async (e:any, state:string[]) => {
    const file = e.target.files[0];

    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onloadend = () => {
            const base64Image = reader.result;
            resolve(base64Image);
        };

        reader.onerror = () => {
            reject(reader.error);
        };

        reader.readAsDataURL(file);
    })
        .then((base64Image: any) => {
            return([base64Image as string, ...state])
        })
        .catch((error) => {
            console.log(error);
        });
};