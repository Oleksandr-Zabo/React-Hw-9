function MainUserProfile({ userProfile }) {
    console.log('Rendering MainUserProfile with userProfile:', userProfile);
    return (
        <UserProfile data={userProfileData} />
    );
}

function UserProfile({ data }) {
    console.log('Rendering UserProfile with data:', profileData);
    return (
        <DetailedUserProfile data={profileData} />
    );
}

function DetailedUserProfile({ data }) {
    console.log('Rendering DetailedUserProfile with data:', data);
    return (
        <div>
            <h1>{data.name}</h1>
            <p>Email: {data.email}</p>
            <p>Age: {data.age}</p>
        </div>
    );
}

export default MainUserProfile;