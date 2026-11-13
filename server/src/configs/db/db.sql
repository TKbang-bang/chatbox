CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- USERS
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    firstname VARCHAR(50) NOT NULL,
    lastname VARCHAR(50) NOT NULL,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(254) NOT NULL,
    password TEXT NOT NULL,
    avatar TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    CONSTRAINT unique_username_check
        UNIQUE(username),
    CONSTRAINT unique_email_check
        UNIQUE(email),
    CONSTRAINT users_deleted_at_check
        CHECK (deleted_at IS NULL OR deleted_at >= created_at)
);

-- CHATS
CREATE TABLE IF NOT EXISTS chats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_type VARCHAR(10) NOT NULL DEFAULT 'users',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT chats_type_check
        CHECK (chat_type IN ('users', 'group'))
);


-- GROUPS
CREATE TABLE IF NOT EXISTS groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_id UUID NOT NULL,
    name VARCHAR(50) NOT NULL,
    description TEXT,
    avatar TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_chat
        UNIQUE(chat_id),
    CONSTRAINT groups_chat_fk
        FOREIGN KEY (chat_id)
        REFERENCES chats(id)
);

-- CHAT PARTICIPANTS
CREATE TABLE IF NOT EXISTS chats_participants (
    chat_id UUID NOT NULL,
    user_id UUID NOT NULL,
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT chats_participants_pk
        PRIMARY KEY (chat_id, user_id),
    CONSTRAINT participants_chat_fk
        FOREIGN KEY (chat_id)
        REFERENCES chats(id),
    CONSTRAINT participants_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(id)
);

-- MESSAGES
CREATE TABLE IF NOT EXISTS messages (
    id BIGSERIAL PRIMARY KEY,
    chat_id UUID NOT NULL,
    sender_id UUID,
    sender_type VARCHAR(10) NOT NULL DEFAULT 'user',
    message_type VARCHAR(20) NOT NULL DEFAULT 'text',
    content TEXT,
    media_type VARCHAR(10),
    media_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ,

    CONSTRAINT message_chat_fk
        FOREIGN KEY (chat_id)
        REFERENCES chats(id),
    CONSTRAINT message_sender_fk
        FOREIGN KEY (sender_id)
        REFERENCES users(id),
    CONSTRAINT messages_type_check
        CHECK (message_type IN ('text', 'multimedia')),
    CONSTRAINT sender_type_check
        CHECK (message_type IN ('user', 'system')),
    CONSTRAINT messages_media_type_check
        CHECK (
            media_type IS NULL
            OR media_type IN ('image', 'video')
        ),
    CONSTRAINT messages_content_check
        CHECK (
            (
                message_type = 'text'
                AND NULLIF(BTRIM(content), '') IS NOT NULL
                AND media_type IS NULL
                AND media_url IS NULL
            )
            OR
            (
                message_type = 'multimedia'
                AND media_type IS NOT NULL
                AND media_url IS NOT NULL
                AND BTRIM(media_url) <> ''
            )
        ),
    CONSTRAINT messages_deleted_at_check
        CHECK (deleted_at IS NULL OR deleted_at >= created_at)
);
