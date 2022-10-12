export const getMemberId = () => {
    const localData = localStorage.getItem('signUp');
    const localDataParse = JSON.parse(localData!);
    return localDataParse?.member_id;
}