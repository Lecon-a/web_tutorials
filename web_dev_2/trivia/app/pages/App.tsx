function Profile() {

     // Destructure the user object from props
    // const { user } = props;

    // JSON object representing user data: JavaScript Object Notation
    const user = {
        name: "Pontip Nimlyat",
        imageUrl: "https://i.imgur.com/yXOvdOSs.jpg",
        dim: 90,
    };

    return (
        <div className="profile">
        <h1>{user.name}</h1>
        <img
            src={user?.imageUrl}
            className="avatar"
            alt="profile picture"
            style={{
            width: user?.dim,
            height: user?.dim,
            }}
        />
        </div>
    );
    }

    export default Profile
