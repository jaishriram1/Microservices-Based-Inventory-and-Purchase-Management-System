package com.training.service;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.training.business.bean.PurchaseBean;
import com.training.dao.PurchaseDataAccess;
import com.training.web.client.MaterialCategoryConsumer;

@Service
@Transactional
public class PurchaseServiceImpl implements PurchaseService {

	private static Logger LOGGER = LoggerFactory.getLogger(PurchaseServiceImpl.class);

	@Autowired
	private PurchaseDataAccess purchaseDataAccess;

	@Autowired
	private MaterialCategoryConsumer materialCategoryConsumer;

	@Override
	public PurchaseBean addPurchaseDetails(PurchaseBean purchaseBean) throws Exception {
		LOGGER.info("Inside addPurchaseDetails method");

		// Get the category name using the category ID
		String categoryName = materialCategoryConsumer
				.hitGetMaterialCategoryById(purchaseBean.getMaterialCategoryId())
				.getCategoryName();

		// First save the purchase so that purchaseId is generated
		PurchaseBean savedPurchaseBean = purchaseDataAccess.savePurchaseDetail(purchaseBean);

		// Generate transaction ID using the generated purchase ID
		String transactionId = transactionIdGenerator(
				savedPurchaseBean.getVendorName(),
				categoryName,
				savedPurchaseBean.getPurchaseDate(),
				savedPurchaseBean.getPurchaseId()
		);

		// Set transaction ID
		savedPurchaseBean.setTransactionId(transactionId);

		// Save the transaction ID
		return purchaseDataAccess.updateTransactionId(savedPurchaseBean);
	}

	private String transactionIdGenerator(
			String vendorName,
			String materialCategoryName,
			Date purchaseDate,
			Integer purchaseId) {

		String vendorPrefix = safePrefix(vendorName);
		String categoryPrefix = safePrefix(materialCategoryName);
		String datePart = new SimpleDateFormat("MMddyyyy", Locale.ENGLISH)
				.format(purchaseDate);

		return "P_" + vendorPrefix + "_" + datePart + "_"
				+ categoryPrefix + "_" + purchaseId;
	}

	private String safePrefix(String value) {
		if (value == null) {
			return "NA";
		}

		String clean = value.trim().replaceAll("\\s+", "");

		if (clean.length() >= 3) {
			return clean.substring(0, 3).toUpperCase(Locale.ENGLISH);
		}

		return clean.toUpperCase(Locale.ENGLISH);
	}
}