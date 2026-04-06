import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment, updateComment } from "@/api/comments";
import { Comment } from "@/types";
import {
    Box,
    Typography,
    TextField,
    Button,
    IconButton,
    CircularProgress,
    Stack,
} from "@mui/material";
import PaperBox from "@/components/ui/PaperBox";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useModal } from "@/hooks/useModal";
import DeleteCommentModal from "./DeleteCommentModal";

type Props = {
    comments: Comment[];
};

const CommentsSection = ({ comments }: Props) => {
    const [newComment, setNewComment] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setTextContent] = useState("");
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const deleteModal = useModal();
    const queryClient = useQueryClient();

    const invalidate = () =>
        queryClient.invalidateQueries({ queryKey: ["dashboard"] });

    const createMutation = useMutation({
        mutationFn: (text: string) =>
            createComment({
                text,
                date: new Date().toISOString().split("T")[0],
            }),
        onSuccess: () => {
            setNewComment("");
            invalidate();
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, text }: { id: number; text: string }) =>
            updateComment(id, { text }),
        onSuccess: () => {
            setEditingId(null);
            invalidate();
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newComment.trim()) {
            createMutation.mutate(newComment.trim());
        }
    };

    const handleEditStart = (comment: Comment) => {
        setEditingId(comment.id);
        setTextContent(comment.text);
    };

    const handleUpdate = (id: number) => {
        if (editText.trim()) {
            updateMutation.mutate({ id, text: editText.trim() });
        }
    };

    const handleDelete = (id: number) => {
        setSelectedId(id);
        deleteModal.openModal();
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <PaperBox>
            <div>
                <Typography variant="h4" gutterBottom>
                    Comments
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Add a comment"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        sx={{ mb: 2 }}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={
                            createMutation.isPending || !newComment.trim()
                        }
                    >
                        {createMutation.isPending ? (
                            <CircularProgress size={20} />
                        ) : (
                            "Add Comment"
                        )}
                    </Button>
                </Box>

                <Box sx={{ mt: 3 }}>
                    {comments.length === 0 ? (
                        <Typography color="text.secondary">
                            No comments yet
                        </Typography>
                    ) : (
                        <Stack spacing={2}>
                            {comments.map((comment) => (
                                <Box
                                    key={comment.id}
                                    sx={{
                                        p: 2,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        borderRadius: 1,
                                        position: "relative",
                                        "&:hover .comment-actions": {
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    {editingId === comment.id ? (
                                        <Box>
                                            <TextField
                                                fullWidth
                                                multiline
                                                size="small"
                                                value={editText}
                                                onChange={(e) =>
                                                    setTextContent(
                                                        e.target.value,
                                                    )
                                                }
                                                autoFocus
                                            />
                                            <Box
                                                sx={{
                                                    mt: 1,
                                                    display: "flex",
                                                    gap: 1,
                                                }}
                                            >
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    onClick={() =>
                                                        handleUpdate(comment.id)
                                                    }
                                                    disabled={
                                                        updateMutation.isPending
                                                    }
                                                >
                                                    <CheckIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() =>
                                                        setEditingId(null)
                                                    }
                                                >
                                                    <CloseIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    ) : (
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "flex-start",
                                            }}
                                        >
                                            <Box sx={{ flexGrow: 1 }}>
                                                <Typography
                                                    variant="body1"
                                                    sx={{
                                                        whiteSpace: "pre-wrap",
                                                    }}
                                                >
                                                    {comment.text}
                                                </Typography>
                                                <Box sx={{ mt: 1 }}>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                        display="block"
                                                    >
                                                        Written:{" "}
                                                        {formatDate(
                                                            comment.created_at ||
                                                                comment.date,
                                                        )}
                                                    </Typography>
                                                    {comment.updated_at &&
                                                        comment.updated_at !==
                                                            (comment.created_at ||
                                                                comment.date) && (
                                                            <Typography
                                                                variant="caption"
                                                                color="text.secondary"
                                                                sx={{
                                                                    fontStyle:
                                                                        "italic",
                                                                }}
                                                            >
                                                                Edited:{" "}
                                                                {formatDate(
                                                                    comment.updated_at,
                                                                )}
                                                            </Typography>
                                                        )}
                                                </Box>
                                            </Box>
                                            <Box
                                                className="comment-actions"
                                                sx={{
                                                    opacity: 0,
                                                    transition: "opacity 0.2s",
                                                    display: "flex",
                                                    ml: 1,
                                                }}
                                            >
                                                <IconButton
                                                    size="small"
                                                    onClick={() =>
                                                        handleEditStart(comment)
                                                    }
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() =>
                                                        handleDelete(comment.id)
                                                    }
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    )}
                                </Box>
                            ))}
                        </Stack>
                    )}
                </Box>

                <DeleteCommentModal
                    open={deleteModal.isOpen}
                    onClose={deleteModal.closeModal}
                    commentId={selectedId}
                />
            </div>
        </PaperBox>
    );
};

export default CommentsSection;
