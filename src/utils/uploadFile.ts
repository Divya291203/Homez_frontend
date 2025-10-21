import api from "./apiAxios";
import API_ENDPOINTS from "./apiConstant";

export async function uploadFile(
	file: File,
	folder: string,
	subfolder: string
): Promise<{ url: string; key: string }> {
	try {
		const formData: FormData = new FormData();
		formData.append("folder", folder);
		formData.append("subfolder", subfolder);
		formData.append("files", file);

		const { data: uploadResponse } = await api.post(
			API_ENDPOINTS.MEDIA.UPLOAD_MEDIA,
			formData,
			{ headers: { "Content-Type": "multipart/form-data" } }
		);

		// Backend returns an array of results, get the first one
		const result = uploadResponse.data[0];
		return {
			url: result.url,
			key: result.key,
		};
	} catch (error) {
		console.error("Error uploading file:", error);
		throw error;
	}
}

export async function uploadMultipleFiles(
	files: File[],
	folder: string,
	subfolder: string
): Promise<{ url: string; key: string }[]> {
	try {
		const formData: FormData = new FormData();
		formData.append("folder", folder);
		formData.append("subfolder", subfolder);

		// Append all files to FormData
		files.forEach((file) => {
			formData.append("files", file);
		});

		const { data: uploadResponse } = await api.post(
			API_ENDPOINTS.MEDIA.UPLOAD_MEDIA,
			formData,
			{ headers: { "Content-Type": "multipart/form-data" } }
		);

		// Backend returns an array of results, map to get all urls and keys
		return uploadResponse.data.map((result: any) => ({
			url: result.url,
			key: result.key,
		}));
	} catch (error) {
		console.error("Error uploading files:", error);
		throw error;
	}
}
